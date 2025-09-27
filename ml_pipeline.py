import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.ensemble import RandomForestClassifier, RandomForestRegressor
from sklearn.metrics import accuracy_score, mean_squared_error, classification_report
import seaborn as sns
import matplotlib.pyplot as plt
from fpdf import FPDF
import os


# ---------- Utility: PDF Report Generator ----------
def save_pdf_report(title: str, metrics: dict, output_path: Path, plot_path: Path = None):
    pdf = FPDF()
    pdf.add_page()
    pdf.set_font("Arial", "B", 16)
    pdf.cell(200, 10, title, ln=True, align="C")

    pdf.set_font("Arial", "", 12)
    pdf.ln(10)
    pdf.cell(200, 10, "Metrics:", ln=True)

    for key, value in metrics.items():
        pdf.cell(200, 10, f"{key}: {value}", ln=True)

    if plot_path and Path(plot_path).exists():
        pdf.ln(10)
        pdf.cell(200, 10, "Correlation Heatmap:", ln=True)
        pdf.image(str(plot_path), x=10, w=180)

    pdf.output(str(output_path))
    print(f"[save_pdf_report] PDF saved to {output_path}")


# ---------- Otolith Pipeline ----------
def run_otolith_pipeline(file_path: Path, analysis_id: str):
    if file_path.suffix.lower() != ".csv":
        raise ValueError("Otolith pipeline only accepts CSV files")

    df = pd.read_csv(file_path)
    X = df.drop(columns=["species"])
    y = df["species"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    clf = Pipeline([
        ("scaler", StandardScaler()),
        ("rf", RandomForestClassifier(n_estimators=200, random_state=42))
    ])
    clf.fit(X_train, y_train)
    y_pred = clf.predict(X_test)

    accuracy = accuracy_score(y_test, y_pred)
    report = classification_report(y_test, y_pred, output_dict=True)

    metrics = {
        "accuracy": round(accuracy, 4),
        "samples": len(df),
        "unique_species": df["species"].nunique()
    }

    # Save PDF report
    output_pdf = file_path.parent / f"{analysis_id}_otolith_report.pdf"
    save_pdf_report("Otolith Analysis Report", metrics, output_pdf)

    return {"samples": metrics["samples"], "species": metrics["unique_species"], "report_pdf": str(output_pdf)}


# ---------- eDNA Pipeline ----------
def run_edna_pipeline(file_path: Path, analysis_id: str):
    ext = file_path.suffix.lower()
    if ext == ".csv":
        df = pd.read_csv(file_path)
        if "sequence" not in df.columns or "species" not in df.columns:
            raise ValueError("eDNA CSV must contain 'sequence' and 'species' columns")
        samples = len(df)
        species_count = df["species"].nunique()
        metrics = {
            "samples": samples,
            "unique_species": species_count,
            "status": "eDNA analysis completed (CSV)"
        }
        # Save PDF report
        output_pdf = file_path.parent / f"{analysis_id}_edna_report.pdf"
        save_pdf_report("eDNA Analysis Report", metrics, output_pdf)
        return {"samples": samples, "species": species_count, "report_pdf": str(output_pdf)}
    elif ext in [".fas", ".fasta"]:
        # Call taxonomy extraction for FASTA
        from taxonomy import generate_taxonomy_xml
        output_xml = file_path.parent / f"{analysis_id}.xml"
        xml_path = generate_taxonomy_xml(str(file_path), str(output_xml))
        # Count entries in XML (optional, for report)
        samples = 0
        try:
            import xml.etree.ElementTree as ET
            tree = ET.parse(str(output_xml))
            samples = len(tree.findall(".//Fish"))
        except Exception:
            pass
        metrics = {
            "samples": samples,
            "unique_species": samples,  # For FASTA, treat each entry as unique
            "status": "eDNA taxonomy extraction completed (FASTA)"
        }
        return {"samples": samples, "species": samples, "taxonomy_xml": str(output_xml)}
    else:
        raise ValueError("eDNA pipeline only accepts CSV, FAS, or FASTA files")


# ---------- Biodiversity Pipeline ----------
def run_biodiversity_pipeline(file_path: Path, analysis_id: str):
    if file_path.suffix.lower() != ".csv":
        raise ValueError("Biodiversity pipeline only accepts CSV files")

    df = pd.read_csv(file_path)
    if "species_richness" not in df.columns:
        raise ValueError("Biodiversity CSV must contain 'species_richness' column")

    X = df.drop(columns=["species_richness"])
    y = df["species_richness"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    reg_model = RandomForestRegressor(n_estimators=200, random_state=42)
    reg_model.fit(X_train, y_train)
    y_pred = reg_model.predict(X_test)

    rmse = np.sqrt(mean_squared_error(y_test, y_pred))

    # Generate correlation heatmap
    plt.figure(figsize=(8, 6))
    sns.heatmap(df.corr(), annot=True, cmap="coolwarm")
    heatmap_path = file_path.parent / f"{analysis_id}_biodiversity_correlation.png"
    plt.savefig(heatmap_path, dpi=150)
    plt.close()

    metrics = {
        "samples": len(df),
        "rmse": round(rmse, 4)
    }

    # Save PDF report with heatmap
    output_pdf = file_path.parent / f"{analysis_id}_biodiversity_report.pdf"
    save_pdf_report("Biodiversity Analysis Report", metrics, output_pdf, plot_path=heatmap_path)

    return {"samples": metrics["samples"], "species": 0, "report_pdf": str(output_pdf)}
