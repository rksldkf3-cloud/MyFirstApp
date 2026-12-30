from openpyxl import Workbook

wb = Workbook()
ws = wb.active
ws.append(["항목", "금액"])
ws.append(["커피", "5000"])
ws.append(["점심", "10000"])
ws.append(["합계", "=SUM(B2:B3)"])
wb.save("expenses.xlsx")
print("완료")