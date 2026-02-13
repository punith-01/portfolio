import sys
sys.stdout.reconfigure(encoding='utf-8')

try:
    from PyPDF2 import PdfReader
    reader = PdfReader(r"c:\Users\PUNITH ARADHYA P\OneDrive\Desktop\Rave-Portfolio-Design\Rave-Portfolio-Design\PUNITH-ARADHYA-P-FlowCV-Resume-20260131.pdf")
    
    # Save to a file for better reading
    with open("resume_content.txt", "w", encoding="utf-8") as f:
        for i, page in enumerate(reader.pages):
            text = page.extract_text()
            if text:
                f.write(f"=== PAGE {i+1} ===\n")
                f.write(text)
                f.write("\n\n")
                print(f"Page {i+1} extracted successfully")
    
    print("\nContent saved to resume_content.txt")
    
except ImportError:
    print("PyPDF2 not installed - install with: pip install PyPDF2")
except Exception as e:
    print(f"Error: {e}")
