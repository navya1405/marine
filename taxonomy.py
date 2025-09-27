import re
import time
import os
from Bio import SeqIO
import requests
import xml.etree.ElementTree as ET
from xml.dom import minidom

def clean_name(name):
    try:
        parts = name.split('|')
        if len(parts) > 1:
            species_name = parts[1].strip()
            species_name = re.sub(r'\s+sp\..*', '', species_name)
            species_name = re.sub(r'\s+cf\..*', '', species_name)
            return species_name
        print(f"Warning: Invalid header format for '{name}'")
        return None
    except Exception as e:
        print(f"Error parsing header '{name}': {e}")
        return None

def get_taxonomy(species_name):
    taxonomy = {
        'kingdom': 'NA',
        'phylum': 'NA',
        'class': 'NA',
        'order': 'NA',
        'family': 'NA',
        'genus': 'NA',
        'species': 'NA'
    }
    try:
        url = f"https://api.gbif.org/v1/species/match?name={species_name.replace(' ', '%20')}"
        response = requests.get(url, timeout=10)
        response.raise_for_status()
        data = response.json()
        for rank in taxonomy:
            if rank in data:
                taxonomy[rank] = data[rank]
    except requests.exceptions.RequestException as e:
        print(f"API error for {species_name}: {e}")
    except ValueError as e:
        print(f"JSON decode error for {species_name}: {e}")
    return taxonomy

def generate_taxonomy_xml(fasta_file, output_file, max_sequences=3000):
    if not os.path.exists(fasta_file):
        print(f"Error: FASTA file '{fasta_file}' not found")
        return None
    root = ET.Element("FishDatabase")
    processed_entries = 0
    for record in SeqIO.parse(fasta_file, "fasta"):
        if processed_entries >= max_sequences:
            break
        sequence_id = record.id
        raw_name = clean_name(record.description)
        if raw_name:
            taxonomy = get_taxonomy(raw_name)
            fish = ET.SubElement(root, "Fish")
            ET.SubElement(fish, "SequenceID").text = sequence_id
            ET.SubElement(fish, "RawName").text = raw_name
            ET.SubElement(fish, "Kingdom").text = taxonomy['kingdom']
            ET.SubElement(fish, "Phylum").text = taxonomy['phylum']
            ET.SubElement(fish, "Class").text = taxonomy['class']
            ET.SubElement(fish, "Order").text = taxonomy['order']
            ET.SubElement(fish, "Family").text = taxonomy['family']
            ET.SubElement(fish, "Genus").text = taxonomy['genus']
            ET.SubElement(fish, "Species").text = taxonomy['species']
            processed_entries += 1
            time.sleep(1)
    rough_string = ET.tostring(root, 'utf-8')
    reparsed = minidom.parseString(rough_string)
    pretty_xml = reparsed.toprettyxml(indent="\t")
    with open(output_file, "w", encoding="utf-8") as f:
        f.write(pretty_xml)
    print(f"Processed {processed_entries} entries. Generated taxonomy data in {output_file}")
    return output_file
