from pathlib import Path
import pandas as pd, numpy as np, xarray as xr, json
from Bio import SeqIO
from lxml import etree
import os
import traceback

# Always resolve absolute paths
BASE_DIR = Path(__file__).parent.resolve()
data_folder = BASE_DIR / "data"
output_folder = BASE_DIR / "standardized"
output_folder.mkdir(exist_ok=True)

def standardize_netcdf(path: Path):
    try:
        print(f"[standardize_netcdf] Reading {path}")
        ds = xr.open_dataset(path)
        df = ds.to_dataframe().reset_index()
        out_path = output_folder / (path.stem + ".csv")
        print(f"[standardize_netcdf] Writing {len(df)} rows to {out_path}")
        df.to_csv(out_path, index=False)
    except Exception as e:
        print(f"[ERROR][standardize_netcdf] {path} → {e}")
        traceback.print_exc()

def standardize_fasta(path: Path):
    try:
        print(f"[standardize_fasta] Reading {path}")
        rows = [{"id": rec.id, "sequence": str(rec.seq)} for rec in SeqIO.parse(str(path), "fasta")]
        if not rows:
            print(f"[WARN][standardize_fasta] No sequences found in {path}")
        out_path = output_folder / (path.stem + ".csv")
        print(f"[standardize_fasta] Writing {len(rows)} rows to {out_path}")
        pd.DataFrame(rows).to_csv(out_path, index=False)
    except Exception as e:
        print(f"[ERROR][standardize_fasta] {path} → {e}")
        traceback.print_exc()

def standardize_xml(path: Path):
    try:
        print(f"[standardize_xml] Reading {path}")
        tree = etree.parse(str(path))
        rows = [{"tag": el.tag, "text": el.text.strip()} for el in tree.iter() if el.text and el.text.strip()]
        out_path = output_folder / (path.stem + ".csv")
        print(f"[standardize_xml] Writing {len(rows)} rows to {out_path}")
        pd.DataFrame(rows).to_csv(out_path, index=False)
    except Exception as e:
        print(f"[ERROR][standardize_xml] {path} → {e}")
        traceback.print_exc()

def standardize_json(path: Path):
    try:
        print(f"[standardize_json] Reading {path}")
        with open(path) as f:
            data = json.load(f)
        out_path = output_folder / (path.stem + ".csv")
        df = pd.json_normalize(data)
        print(f"[standardize_json] Writing {len(df)} rows to {out_path}")
        df.to_csv(out_path, index=False)
    except Exception as e:
        print(f"[ERROR][standardize_json] {path} → {e}")
        traceback.print_exc()

def clean_csv(path: Path):
    try:
        print(f"[clean_csv] Reading {path}")
        df = pd.read_csv(path)
        df.dropna(axis=1, how="all", inplace=True)
        out_path = output_folder / (path.stem + "_clean.csv")
        print(f"[clean_csv] Writing {len(df)} rows to {out_path}")
        df.to_csv(out_path, index=False)
    except Exception as e:
        print(f"[ERROR][clean_csv] {path} → {e}")
        traceback.print_exc()

def standardize_all():
    print(f"[standardize_all] Looking in {data_folder.resolve()}")
    if not data_folder.exists():
        print(f"[ERROR] Data folder not found: {data_folder}")
        return

    for f in data_folder.iterdir():
        ext = f.suffix.lower()
        print(f"[standardize_all] Processing {f.name} (ext={ext})")
        try:
            if ext == ".nc":
                standardize_netcdf(f)
            elif ext in (".fas", ".fasta"):
                standardize_fasta(f)
            elif ext == ".xml":
                standardize_xml(f)
            elif ext == ".json":
                standardize_json(f)
            elif ext == ".csv":
                clean_csv(f)
            else:
                print(f"[SKIP] Unsupported extension: {f.name}")
        except Exception as e:
            print(f"[ERROR][standardize_all] {f.name} → {e}")
            traceback.print_exc()

    print("✅ Standardization complete.")
    print(f"Output directory: {output_folder.resolve()}")

if __name__ == "__main__":
    standardize_all()
