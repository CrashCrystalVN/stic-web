import json
import os
import sys
import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter


def classify_tier(success_rate: float, p50_ms: float) -> tuple[str, bool]:
    if success_rate >= 99.5 and p50_ms < 300:
        return f"Đạt chuẩn ({success_rate:.2f}% OK, p50 {p50_ms:.1f}ms)", True
    if success_rate >= 95.0:
        return f"Cần theo dõi ({success_rate:.2f}% OK, p50 {p50_ms:.1f}ms)", False
    return f"Không đạt ({success_rate:.2f}% OK, p50 {p50_ms:.1f}ms)", False


def generate_stress_excel(input_path: str = "stress_test_results.json") -> None:
    if not os.path.exists(input_path):
        print(f"ERROR: Missing measured input file '{input_path}'. Run stress test first; refusing to fabricate numbers.", file=sys.stderr)
        sys.exit(1)

    with open(input_path, "r", encoding="utf-8") as f:
        data = json.load(f)

    if not isinstance(data, list) or len(data) == 0:
        print(f"ERROR: '{input_path}' contains no measured tiers.", file=sys.stderr)
        sys.exit(1)

    total_requests = sum(int(item["totalRequests"]) for item in data)
    total_ok = sum(int(item["successfulRequests"]) for item in data)
    total_failed = max(total_requests - total_ok, 0)
    overall_success_rate = (total_ok / total_requests * 100.0) if total_requests > 0 else 0.0
    peak_rps = max(float(item["rps"]) for item in data)
    min_p50 = min(float(item["p50"]) for item in data)
    max_p50 = max(float(item["p50"]) for item in data)
    min_latency = min(float(item["minLatency"]) for item in data)
    total_mb = sum(float(item["totalMB"]) for item in data)
    min_tier = min(int(item["tier"]) for item in data)
    max_tier = max(int(item["tier"]) for item in data)

    wb = openpyxl.Workbook()

    font_title = Font(name="Segoe UI", size=15, bold=True, color="FFFFFF")
    font_subtitle = Font(name="Segoe UI", size=10, italic=True, color="E0E7FF")
    font_section = Font(name="Segoe UI", size=11, bold=True, color="1E3A8A")
    font_header = Font(name="Segoe UI", size=10, bold=True, color="FFFFFF")
    font_normal = Font(name="Segoe UI", size=10, color="334155")

    font_kpi_num = Font(name="Segoe UI", size=18, bold=True, color="1D4ED8")
    font_kpi_lbl = Font(name="Segoe UI", size=8, bold=True, color="475569")

    fill_dark_navy = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
    fill_blue_header = PatternFill(start_color="1E40AF", end_color="1E40AF", fill_type="solid")
    fill_blue_sub = PatternFill(start_color="2563EB", end_color="2563EB", fill_type="solid")
    fill_zebra = PatternFill(start_color="F8FAFC", end_color="F8FAFC", fill_type="solid")
    fill_kpi = PatternFill(start_color="EFF6FF", end_color="EFF6FF", fill_type="solid")

    fill_badge_green = PatternFill(start_color="DCFCE7", end_color="DCFCE7", fill_type="solid")
    font_badge_green = Font(name="Segoe UI", size=9, bold=True, color="15803D")
    fill_badge_warn = PatternFill(start_color="FEF3C7", end_color="FEF3C7", fill_type="solid")
    font_badge_warn = Font(name="Segoe UI", size=9, bold=True, color="B45309")

    align_center = Alignment(horizontal="center", vertical="center")
    align_left = Alignment(horizontal="left", vertical="center")
    align_right = Alignment(horizontal="right", vertical="center")

    border_thin = Side(border_style="thin", color="CBD5E1")
    border_all = Border(left=border_thin, right=border_thin, top=border_thin, bottom=border_thin)

    # SHEET 1: TỔNG HỢP CÁC MỨC TẢI ĐO ĐƯỢC
    ws1 = wb.active
    ws1.title = "Tổng Hợp Các Mức Tải"
    ws1.views.sheetView[0].showGridLines = True

    ws1.merge_cells("A1:N1")
    ws1["A1"] = f"BÁO CÁO KẾT QUẢ STRESS TEST ({len(data)} MỨC TẢI: {min_tier:,} ĐẾN {max_tier:,} USERS)"
    ws1["A1"].font = font_title
    ws1["A1"].fill = fill_dark_navy
    ws1["A1"].alignment = align_center

    ws1.merge_cells("A2:N2")
    ws1["A2"] = f"Nguồn dữ liệu đo thực tế: {input_path} | Tổng requests đo được: {total_requests:,}"
    ws1["A2"].font = font_subtitle
    ws1["A2"].fill = fill_dark_navy
    ws1["A2"].alignment = align_center
    ws1.row_dimensions[1].height = 32
    ws1.row_dimensions[2].height = 20

    kpis = [
        ("A4:B4", "A5:B5", f"{total_requests:,}", "TỔNG REQUESTS ĐO ĐƯỢC"),
        ("C4:D4", "C5:D5", f"{overall_success_rate:.2f}%", "TỶ LỆ THÀNH CÔNG THỰC TẾ"),
        ("E4:F4", "E5:F5", f"{peak_rps:.1f} req/s", "THÔNG LƯỢNG ĐỈNH (RPS)"),
        ("G4:H4", "G5:H5", f"{min_p50:.1f} ms", "PING TRUNG VỊ THẤP NHẤT (p50)"),
        ("I4:J4", "I5:J5", f"{min_latency:.1f} ms", "PING NHỎ NHẤT (MIN PING)"),
        ("K4:L4", "K5:L5", f"{total_mb:,.1f} MB", "TỔNG DỮ LIỆU ĐÃ TẢI"),
        ("M4:N4", "M5:N5", f"{total_failed:,} LỖI", "TỔNG REQUEST THẤT BẠI"),
    ]

    for m_v, m_l, val, lbl in kpis:
        top_v = m_v.split(":")[0]
        top_l = m_l.split(":")[0]
        ws1.merge_cells(m_v)
        ws1[top_v] = val
        ws1[top_v].font = font_kpi_num
        ws1[top_v].fill = fill_kpi
        ws1[top_v].alignment = align_center
        ws1[top_v].border = border_all

        ws1.merge_cells(m_l)
        ws1[top_l] = lbl
        ws1[top_l].font = font_kpi_lbl
        ws1[top_l].fill = fill_kpi
        ws1[top_l].alignment = align_center
        ws1[top_l].border = border_all

    ws1.row_dimensions[4].height = 26
    ws1.row_dimensions[5].height = 18

    ws1.cell(row=7, column=1, value="BẢNG SO SÁNH HIỆU NĂNG CHI TIẾT TỪ DỮ LIỆU ĐO THỰC TẾ").font = font_section
    headers_t = [
        "Mức tải (Users)", "Tổng Requests", "Số request thành công", "Tỷ lệ Thành công",
        "Thời gian test (s)", "Thông lượng (req/s)", "Dữ liệu tải (MB)",
        "Min Ping (ms)", "p50 Ping (ms)", "Avg Ping (ms)", "p90 Ping (ms)", "p95 Ping (ms)", "Max Ping (ms)",
        "Đánh giá tự động"
    ]

    for c_idx, h in enumerate(headers_t, 1):
        cell = ws1.cell(row=8, column=c_idx, value=h)
        cell.font = font_header
        cell.fill = fill_blue_header
        cell.alignment = align_center
        cell.border = border_all
    ws1.row_dimensions[8].height = 24

    for r_idx, item in enumerate(data, 9):
        sr = float(item["successRate"])
        p50 = float(item["p50"])
        verdict, is_pass = classify_tier(sr, p50)
        row_vals = [
            f"{item['tier']} users",
            int(item["totalRequests"]),
            int(item["successfulRequests"]),
            f"{sr:.2f}%",
            float(item["durationSec"]),
            float(item["rps"]),
            float(item["totalMB"]),
            float(item["minLatency"]),
            p50,
            float(item["avgLatency"]),
            float(item["p90"]),
            float(item["p95"]),
            float(item["maxLatency"]),
            verdict,
        ]

        for c_idx, val in enumerate(row_vals, 1):
            cell = ws1.cell(row=r_idx, column=c_idx, value=val)
            cell.font = font_normal
            cell.border = border_all
            if r_idx % 2 == 1:
                cell.fill = fill_zebra
            if c_idx in [1, 4]:
                cell.alignment = align_center
            elif c_idx in [2, 3]:
                cell.alignment = align_right
                cell.number_format = "#,##0"
            elif c_idx in [5, 6, 7, 8, 9, 10, 11, 12, 13]:
                cell.alignment = align_right
                cell.number_format = "#,##0.0"
            elif c_idx == 14:
                cell.alignment = align_center
                cell.fill = fill_badge_green if is_pass else fill_badge_warn
                cell.font = font_badge_green if is_pass else font_badge_warn
            else:
                cell.alignment = align_left
        ws1.row_dimensions[r_idx].height = 22

    for col in ws1.columns:
        max_len = max(len(str(cell.value or "")) for cell in col)
        col_letter = get_column_letter(col[0].column)
        ws1.column_dimensions[col_letter].width = max(max_len + 3, 14)
    ws1.column_dimensions["A"].width = 18
    ws1.column_dimensions["N"].width = 36

    # SHEET 2: PHÂN VỊ ĐỘ TRỄ CHI TIẾT
    ws2 = wb.create_sheet(title="Độ Trễ & Phân Vị Chi Tiết")
    ws2.views.sheetView[0].showGridLines = True

    ws2.merge_cells("A1:H1")
    ws2["A1"] = "PHÂN TÍCH PHÂN VỊ ĐỘ TRỄ PING QUA TỪNG MỨC CONCURRENCY"
    ws2["A1"].font = font_title
    ws2["A1"].fill = fill_dark_navy
    ws2["A1"].alignment = align_center
    ws2.row_dimensions[1].height = 32

    headers_p = [
        "Mức tải (Users)", "Min Ping (ms)", "Trung vị p50 (ms)", "Trung bình (ms)",
        "90% users p90 (ms)", "95% users p95 (ms)", "Max Ping (ms)", "Chênh lệch p95 - p50 (ms)"
    ]
    for c_idx, h in enumerate(headers_p, 1):
        cell = ws2.cell(row=3, column=c_idx, value=h)
        cell.font = font_header
        cell.fill = fill_blue_sub
        cell.alignment = align_center
        cell.border = border_all
    ws2.row_dimensions[3].height = 24

    for r_idx, item in enumerate(data, 4):
        spread = max(float(item["p95"]) - float(item["p50"]), 0.0)
        p_row = [
            f"{item['tier']} users",
            float(item["minLatency"]),
            float(item["p50"]),
            float(item["avgLatency"]),
            float(item["p90"]),
            float(item["p95"]),
            float(item["maxLatency"]),
            spread,
        ]
        for c_idx, val in enumerate(p_row, 1):
            cell = ws2.cell(row=r_idx, column=c_idx, value=val)
            cell.font = font_normal
            cell.border = border_all
            if r_idx % 2 == 1:
                cell.fill = fill_zebra
            if c_idx == 1:
                cell.alignment = align_center
            else:
                cell.alignment = align_right
                cell.number_format = "#,##0.0"
        ws2.row_dimensions[r_idx].height = 20

    for col in ws2.columns:
        max_len = max(len(str(cell.value or "")) for cell in col)
        col_letter = get_column_letter(col[0].column)
        ws2.column_dimensions[col_letter].width = max(max_len + 3, 18)

    # SHEET 3: KẾT LUẬN TỰ ĐỘNG TỪ SỐ LIỆU THỰC TẾ
    ws3 = wb.create_sheet(title="Kết Luận Tự Động")
    ws3.views.sheetView[0].showGridLines = True

    ws3.merge_cells("A1:D1")
    ws3["A1"] = "KẾT LUẬN TỰ ĐỘNG TỪ KẾT QUẢ ĐO THỰC TẾ"
    ws3["A1"].font = font_title
    ws3["A1"].fill = fill_dark_navy
    ws3["A1"].alignment = align_center
    ws3.row_dimensions[1].height = 32

    headers_rec = ["Hạng mục đánh giá", "Giá trị đo được", "Ngưỡng kiểm tra", "Trạng thái"]
    for c_idx, h in enumerate(headers_rec, 1):
        cell = ws3.cell(row=3, column=c_idx, value=h)
        cell.font = font_header
        cell.fill = fill_blue_header
        cell.alignment = align_center
        cell.border = border_all
    ws3.row_dimensions[3].height = 24

    error_rate = 100.0 - overall_success_rate
    recs = [
        ("Mức tải cao nhất đã chạy", f"{max_tier:,} users ({peak_rps:.1f} req/s)", "Đo trực tiếp từ JSON", True),
        ("Tỷ lệ lỗi tổng hợp", f"{error_rate:.2f}% ({total_failed:,}/{total_requests:,})", "< 1.0%", error_rate < 1.0),
        ("Biên độ p50 đo được", f"{min_p50:.1f} ms - {max_p50:.1f} ms", "< 300.0 ms", max_p50 < 300.0),
        ("Tổng lưu lượng truyền tải", f"{total_mb:,.1f} MB", "Đo trực tiếp từ response bytes", True),
    ]

    for r_idx, (metric, measured, threshold, passed) in enumerate(recs, 4):
        vals = [metric, measured, threshold, "ĐẠT" if passed else "CẦN XỬ LÝ"]
        for c_idx, val in enumerate(vals, 1):
            cell = ws3.cell(row=r_idx, column=c_idx, value=val)
            cell.font = font_normal
            cell.border = border_all
            if r_idx % 2 == 1:
                cell.fill = fill_zebra
            if c_idx == 4:
                cell.alignment = align_center
                cell.fill = fill_badge_green if passed else fill_badge_warn
                cell.font = font_badge_green if passed else font_badge_warn
            elif c_idx in [2, 3]:
                cell.alignment = align_center
            else:
                cell.alignment = align_left
        ws3.row_dimensions[r_idx].height = 24

    for col in ws3.columns:
        max_len = max(len(str(cell.value or "")) for cell in col)
        col_letter = get_column_letter(col[0].column)
        ws3.column_dimensions[col_letter].width = max(max_len + 4, 20)

    out_file = f"STIC_Bao_Cao_Stress_Test_{min_tier}_Den_{max_tier}_Users.xlsx"
    wb.save(out_file)
    print(f"Report generated from measured data ({input_path}): {out_file}")


if __name__ == "__main__":
    arg_path = sys.argv[1] if len(sys.argv) > 1 else "stress_test_results.json"
    generate_stress_excel(arg_path)
