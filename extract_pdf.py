import fitz  # PyMuPDF
import os

pdf_path = r"C:\Users\kbath\Downloads\Adhunik-Furniture.pdf"
output_dir = r"c:\Projects\Adhunik Furniture\public\images\catalog"

os.makedirs(output_dir, exist_ok=True)

doc = fitz.open(pdf_path)
for i in range(len(doc)):
    page = doc.load_page(i)
    pix = page.get_pixmap(dpi=150)
    output_path = os.path.join(output_dir, f"page-{i+1}.jpg")
    pix.save(output_path)
    print(f"Saved {output_path}")

print("Extraction complete.")
