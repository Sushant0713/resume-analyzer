import PyPDF2

def read_pdf_from_base64(b64_string):
    import base64
    from io import BytesIO

    pdf_data = base64.b64decode(b64_string)
    pdf_stream = BytesIO(pdf_data)

    reader = PyPDF2.PdfReader(pdf_stream)
    text = ""

    for page in reader.pages:
        text += page.extract_text() + "\n"

    return text
