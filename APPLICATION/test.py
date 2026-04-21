import tkinter as tk
from tkinter import messagebox
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet

def generate_pdf():
    name = name_var.get()
    item = item_var.get()
    amount = amount_var.get()

    if not name or not item or not amount:
        messagebox.showerror("Error", "Fill all fields")
        return

    filename = "invoice.pdf"
    doc = SimpleDocTemplate(filename, pagesize=A4)
    styles = getSampleStyleSheet()

    content = []
    content.append(Paragraph(f"Invoice for: {name}", styles['Title']))
    content.append(Paragraph(f"Item: {item}", styles['Normal']))
    content.append(Paragraph(f"Amount: ₹{amount}", styles['Normal']))

    doc.build(content)

    messagebox.showinfo("Success", "Invoice Generated!")

# UI
root = tk.Tk()
root.title("Simple Invoice Generator")
root.geometry("400x300")

name_var = tk.StringVar()
item_var = tk.StringVar()
amount_var = tk.StringVar()

tk.Label(root, text="Customer Name").pack()
tk.Entry(root, textvariable=name_var).pack()

tk.Label(root, text="Item").pack()
tk.Entry(root, textvariable=item_var).pack()

tk.Label(root, text="Amount").pack()
tk.Entry(root, textvariable=amount_var).pack()

tk.Button(root, text="Generate Invoice", command=generate_pdf).pack(pady=20)

root.mainloop()