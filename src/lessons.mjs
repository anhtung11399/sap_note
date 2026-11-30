// Lộ trình: thứ tự trong LESSONS = thứ tự học. File nội dung: src/lessons/<slug>.html
export const PHASES = [
  { id: 0, name: 'Định hướng', color: '#64748b', desc: 'Từ end user lên BA / consultant FICO-MM: vai trò, ECC và S/4HANA, Universal Journal, cách cấu hình được tổ chức.' },
  { id: 1, name: 'Cấu trúc tổ chức và dữ liệu gốc', color: '#0a6ed1', desc: 'Company code, controlling area, plant, purchasing org, chart of accounts, GL, Business Partner, material master.' },
  { id: 2, name: 'MM chuyên sâu', color: '#d97706', desc: 'Mua hàng, release strategy, movement type, định giá, account determination, kiểm tra hoá đơn, MRP, đóng kỳ MM.' },
  { id: 3, name: 'FI: kế toán tài chính', color: '#059669', desc: 'Sổ cái, công nợ phải trả, phải thu, tài sản cố định, ngân hàng, ngoại tệ, thuế và kế toán Việt Nam, đóng sổ.' },
  { id: 4, name: 'CO: kế toán quản trị', color: '#7c3aed', desc: 'Cost center, internal order, giá thành sản phẩm, Material Ledger, profit center, Margin Analysis.' },
  { id: 5, name: 'Tích hợp và dự án', color: '#dc2626', desc: 'Tích hợp MM-SD-PP với FI-CO, vai trò BA trong SAP Activate, viết tài liệu, test, chuyển đổi dữ liệu, báo cáo, hỗ trợ sự cố.' },
  { id: 6, name: 'Dự án mô phỏng và chứng chỉ', color: '#0f766e', desc: 'Thiết kế trọn một công ty sản xuất Việt Nam trên S/4HANA, ôn chứng chỉ và phỏng vấn.' },
];

export const LESSONS = [
  {
    slug: 'lo-trinh', phase: 0, mins: 30,
    title: 'Từ end user lên BA / consultant FICO-MM',
    desc: 'Consultant FICO-MM làm gì khác end user và support, bạn đang ở đâu, cần thêm gì, lộ trình này dẫn bạn đi thế nào, chứng chỉ nào đáng thi.',
    goals: ['Biết khoảng cách giữa kỹ năng hiện tại và yêu cầu của consultant', 'Hiểu cách học cấu hình SAP hiệu quả', 'Chọn được chứng chỉ và lịch học phù hợp'],
  },
  {
    slug: 's4hana-nen-tang', phase: 0, mins: 50,
    title: 'S/4HANA khác ECC ở đâu: Universal Journal, BP, Fiori',
    desc: 'ACDOCA, cost element thành GL account, Business Partner bắt buộc, Material Ledger bắt buộc, MATDOC, Fiori, Simplification List, cách cấu hình được tổ chức (IMG, client, transport).',
    goals: ['Giải thích Universal Journal cho người khác', 'Biết những thay đổi lớn khi chuyển từ ECC', 'Tự tin đi lại trong SPRO và hiểu transport'],
  },
  {
    slug: 'cau-truc-to-chuc', phase: 1, mins: 60,
    title: 'Cấu trúc tổ chức: company code, controlling area, plant',
    desc: 'Các đơn vị tổ chức của FI, CO, MM, SD và cách chúng gắn với nhau, các quyết định thiết kế khó đổi về sau, mẫu cho tập đoàn nhiều công ty tại Việt Nam.',
    goals: ['Vẽ được sơ đồ cấu trúc tổ chức cho một doanh nghiệp', 'Biết quyết định nào gần như không đổi được sau go-live', 'Cấu hình được các bước gán tổ chức'],
  },
  {
    slug: 'du-lieu-goc-fi', phase: 1, mins: 55,
    title: 'Dữ liệu gốc FI: chart of accounts, GL account, Business Partner',
    desc: 'Operating / group / country chart of accounts, GL account type, account group, field status, reconciliation account, Business Partner cho khách hàng và nhà cung cấp, house bank.',
    goals: ['Thiết kế hệ thống tài khoản cho công ty Việt Nam', 'Cấu hình GL account đúng loại', 'Hiểu BP role, grouping và CVI'],
  },
  {
    slug: 'du-lieu-goc-mm', phase: 1, mins: 50,
    title: 'Dữ liệu gốc MM: material master, info record, source list',
    desc: 'Material type, các view của material master, valuation class, price control, purchasing info record, source list, BP nhà cung cấp phần mua hàng.',
    goals: ['Hiểu vì sao material type điều khiển nhiều thứ', 'Biết view nào ảnh hưởng tới kế toán', 'Cấu hình material type và valuation class'],
  },
  {
    slug: 'mua-hang', phase: 2, mins: 60,
    title: 'Mua hàng: PR, PO, release strategy, pricing',
    desc: 'Quy trình Procure-to-Pay, document type, number range, release strategy bằng classification và flexible workflow, calculation schema, contract, scheduling agreement, output.',
    goals: ['Cấu hình release strategy theo giá trị và loại PO', 'Đọc được calculation schema', 'Thiết kế quy trình mua hàng cho doanh nghiệp'],
  },
  {
    slug: 'kho-movement', phase: 2, mins: 55,
    title: 'Quản lý kho: movement type, loại tồn kho, kiểm kê',
    desc: 'Movement type thường dùng, stock type, special stock (consignment, subcontracting), reservation, chuyển kho, kiểm kê, MATDOC và báo cáo tồn.',
    goals: ['Biết movement type nào sinh bút toán gì', 'Xử lý được hàng gửi bán và gia công', 'Hướng dẫn kiểm kê cuối năm'],
  },
  {
    slug: 'dinh-gia', phase: 2, mins: 65,
    title: 'Định giá vật tư và account determination (OBYC)',
    desc: 'Valuation area, price control S và V, Material Ledger, valuation class, valuation grouping code, transaction key BSX, WRX, GBB, PRD, KDM và cách tìm tài khoản của một bút toán.',
    goals: ['Giải thích được vì sao một bút toán MM rơi vào tài khoản đó', 'Cấu hình OBYC cho một nhóm vật tư mới', 'Hiểu chênh lệch giá đi đâu'],
  },
  {
    slug: 'hoa-don-ncc', phase: 2, mins: 55,
    title: 'Kiểm tra hoá đơn: MIRO, GR/IR, tolerance, khoá thanh toán',
    desc: 'Logistics Invoice Verification, so khớp ba chiều, GR/IR, tolerance key, chặn và gỡ chặn hoá đơn, chi phí giao hàng, credit memo, subsequent debit, ERS, dọn GR/IR.',
    goals: ['Biết vì sao hoá đơn bị khoá và gỡ thế nào', 'Cấu hình tolerance phù hợp', 'Xử lý số dư GR/IR cuối kỳ'],
  },
  {
    slug: 'mrp-dong-ky-mm', phase: 2, mins: 45,
    title: 'MRP, đóng kỳ MM và báo cáo MM',
    desc: 'MRP Live, MRP type, lot size, kết quả MRP, mở kỳ vật tư MMPV, báo cáo tồn kho và mua hàng hay dùng, Fiori app tương ứng.',
    goals: ['Đọc được kết quả MRP', 'Đóng kỳ MM đúng thứ tự', 'Biết báo cáo nào trả lời câu hỏi nào'],
  },
  {
    slug: 'so-cai', phase: 3, mins: 60,
    title: 'Sổ cái: chứng từ, kỳ kế toán, ledger, document splitting',
    desc: 'Cấu trúc chứng từ, document type, posting key, number range, posting period, ledger chính và phụ, nhiều loại tiền, document splitting, parked và held document.',
    goals: ['Đọc hiểu mọi chứng từ FI', 'Cấu hình kỳ kế toán và document type', 'Hiểu document splitting để lập báo cáo theo segment / profit center'],
  },
  {
    slug: 'phai-tra', phase: 3, mins: 55,
    title: 'Công nợ phải trả và chạy thanh toán (F110)',
    desc: 'Hoá đơn FI và MM, tạm ứng nhà cung cấp, payment terms, payment program F110, house bank, payment method, thuế nhà thầu, đối chiếu công nợ.',
    goals: ['Cấu hình và chạy F110', 'Xử lý tạm ứng và cấn trừ', 'Hướng dẫn đối chiếu công nợ nhà cung cấp'],
  },
  {
    slug: 'phai-thu', phase: 3, mins: 55,
    title: 'Công nợ phải thu, tích hợp SD và quản lý tín dụng',
    desc: 'Order-to-Cash nhìn từ FI, account determination VKOA, thu tiền, thanh toán một phần, dunning, credit management, tranh chấp.',
    goals: ['Hiểu bút toán của billing', 'Cấu hình VKOA', 'Xử lý thu tiền và cấn trừ công nợ'],
  },
  {
    slug: 'tai-san', phase: 3, mins: 55,
    title: 'Tài sản cố định (Asset Accounting mới)',
    desc: 'Chart of depreciation, depreciation area, asset class, mua tài sản, xây dựng dở dang, khấu hao, thanh lý, điều chuyển, chuyển đổi số dư tài sản khi go-live.',
    goals: ['Cấu hình Asset Accounting cho công ty Việt Nam', 'Chạy khấu hao và đọc lỗi', 'Chuyển đổi dữ liệu tài sản'],
  },
  {
    slug: 'ngan-hang-ngoai-te', phase: 3, mins: 50,
    title: 'Ngân hàng, tiền mặt và ngoại tệ',
    desc: 'House bank và bank account, sao kê điện tử, tiền mặt, tỷ giá, đánh giá lại ngoại tệ cuối kỳ, chênh lệch tỷ giá đã thực hiện và chưa thực hiện.',
    goals: ['Cấu hình ngân hàng và sao kê', 'Chạy đánh giá lại ngoại tệ', 'Hiểu chênh lệch tỷ giá trong SAP'],
  },
  {
    slug: 'thue-viet-nam', phase: 3, mins: 60,
    title: 'Thuế và kế toán Việt Nam trên SAP',
    desc: 'Tax procedure và tax code VAT, hoá đơn điện tử, Thông tư 99/2025 thay Thông tư 200, hệ thống tài khoản VAS song song với tài khoản tập đoàn, báo cáo theo chuẩn Việt Nam, VND không có số lẻ.',
    goals: ['Cấu hình VAT đầu vào, đầu ra', 'Thiết kế chart of accounts đáp ứng cả VAS và tập đoàn', 'Biết những điểm đặc thù khi triển khai ở Việt Nam'],
  },
  {
    slug: 'dong-so', phase: 3, mins: 50,
    title: 'Đóng sổ cuối kỳ FI',
    desc: 'Danh sách việc đóng sổ tháng và năm theo thứ tự, trích trước, phân loại lại GR/IR, đánh giá ngoại tệ, kết chuyển số dư, financial statement version, Closing Cockpit / Financial Closing.',
    goals: ['Lập checklist đóng sổ cho doanh nghiệp', 'Biết thứ tự phụ thuộc giữa các bước MM, FI, CO', 'Xử lý lỗi thường gặp khi đóng sổ'],
  },
  {
    slug: 'cost-center', phase: 4, mins: 55,
    title: 'CO: cost element, cost center, phân bổ',
    desc: 'Controlling area, cost element trong S/4 (GL account), cost center và standard hierarchy, kế hoạch, activity type, assessment, distribution, statistical key figure.',
    goals: ['Thiết kế cost center hierarchy', 'Cấu hình và chạy phân bổ chi phí', 'Đọc báo cáo kế hoạch so với thực tế'],
  },
  {
    slug: 'internal-order', phase: 4, mins: 40,
    title: 'Internal order, ngân sách và settlement',
    desc: 'Order type, internal order thống kê và thật, ngân sách và availability control, settlement profile, đầu tư qua order vào AuC.',
    goals: ['Dùng internal order cho dự án / sự kiện', 'Cấu hình kiểm soát ngân sách', 'Settle chi phí đúng đích'],
  },
  {
    slug: 'gia-thanh', phase: 4, mins: 65,
    title: 'Giá thành sản phẩm và Material Ledger',
    desc: 'Costing variant, cost component, standard cost estimate, production order costing, WIP, variance, settlement, actual costing của Material Ledger.',
    goals: ['Chạy và giải thích standard cost estimate', 'Hiểu chuỗi đóng kỳ của sản xuất', 'Giải thích chênh lệch giá thành cho kế toán'],
  },
  {
    slug: 'loi-nhuan', phase: 4, mins: 50,
    title: 'Profit center và Margin Analysis (CO-PA)',
    desc: 'Profit center accounting trong Universal Journal, gán profit center, segment, Margin Analysis theo khách hàng / sản phẩm / kênh, so sánh với costing-based CO-PA.',
    goals: ['Thiết kế profit center cho báo cáo quản trị', 'Hiểu Margin Analysis lấy dữ liệu từ đâu', 'Trả lời câu hỏi lãi lỗ theo nhiều chiều'],
  },
  {
    slug: 'tich-hop', phase: 5, mins: 60,
    title: 'Tích hợp: từng bước nghiệp vụ sinh bút toán gì',
    desc: 'Procure-to-Pay, Order-to-Cash, Plan-to-Produce, Record-to-Report: mỗi bước MM, SD, PP sinh bút toán nào, tài khoản nào, ở đâu cấu hình.',
    goals: ['Vẽ được dòng bút toán của cả chuỗi nghiệp vụ', 'Biết điểm tích hợp để gỡ lỗi nhanh', 'Giải thích cho kế toán và người dùng nghiệp vụ'],
  },
  {
    slug: 'ba-du-an', phase: 5, mins: 65,
    title: 'BA trong dự án SAP: Activate, fit-to-standard, FSD, test, cutover',
    desc: 'Các giai đoạn SAP Activate, workshop fit-to-standard, BPD, gap và RICEFW, viết functional spec cho ABAP và Fiori / UI5, test SIT / UAT, Migration Cockpit, cutover, hypercare.',
    goals: ['Dẫn được một workshop với người dùng', 'Viết functional spec mà developer làm được ngay', 'Lập kế hoạch chuyển đổi dữ liệu và cutover'],
  },
  {
    slug: 'bao-cao-fiori', phase: 5, mins: 45,
    title: 'Báo cáo, Fiori app và dữ liệu',
    desc: 'Báo cáo FI, CO, MM chuẩn, Fiori app thay cho T-code, CDS view, embedded analytics, khi nào cần báo cáo tuỳ chỉnh, các bảng dữ liệu chính để tra cứu.',
    goals: ['Chọn báo cáo chuẩn trước khi đòi phát triển', 'Đọc được bảng dữ liệu bằng SE16N', 'Viết yêu cầu báo cáo rõ ràng'],
  },
  {
    slug: 'ho-tro-su-co', phase: 5, mins: 50,
    title: 'Hỗ trợ vận hành: gỡ lỗi như consultant',
    desc: 'Quy trình xử lý ticket, đọc message, tìm cấu hình gây lỗi, tra bảng, SAP Note / KBA, những lỗi FICO-MM hay gặp nhất và cách xử lý.',
    goals: ['Có phương pháp gỡ lỗi thay vì đoán', 'Tự tìm được cấu hình gây lỗi', 'Viết câu trả lời ticket rõ ràng'],
  },
  {
    slug: 'du-an', phase: 6, mins: 240,
    title: 'Dự án mô phỏng: công ty sản xuất Sao Mai trên S/4HANA',
    desc: 'Từ yêu cầu doanh nghiệp tới thiết kế tổ chức, dữ liệu gốc, cấu hình FI, CO, MM, kịch bản test end-to-end, kế hoạch chuyển đổi dữ liệu và cutover.',
    goals: ['Tự thiết kế một giải pháp FICO-MM hoàn chỉnh', 'Có tài liệu mẫu để dùng trong dự án thật', 'Có câu chuyện dự án để kể khi phỏng vấn'],
  },
  {
    slug: 'chung-chi-phong-van', phase: 6, mins: 60,
    title: 'Ôn chứng chỉ và phỏng vấn consultant',
    desc: 'Các chứng chỉ FI, CO, MM hiện tại, cách học trên SAP Learning, cách ôn, câu hỏi phỏng vấn kỹ thuật và tình huống thường gặp kèm gợi ý trả lời.',
    goals: ['Có kế hoạch ôn chứng chỉ', 'Trả lời được câu hỏi phỏng vấn hay gặp', 'Biết cách trình bày kinh nghiệm của mình'],
  },
];

export const EXTRA = [
  { slug: 'tcode', title: 'Bảng T-code FI, CO, MM', desc: 'T-code dùng hằng ngày và khi cấu hình, kèm Fiori app tương ứng trên S/4HANA.' },
  { slug: 'loi-thuong-gap', title: 'Lỗi thường gặp và cách xử lý', desc: 'Thông báo lỗi FI, CO, MM hay gặp trong hỗ trợ vận hành, nguyên nhân và chỗ cấu hình cần xem.' },
  { slug: 'bang-du-lieu', title: 'Bảng dữ liệu chính', desc: 'Các bảng FI, CO, MM hay tra bằng SE16N và quan hệ giữa chúng, ECC và S/4HANA.' },
  { slug: 'cau-hoi', title: 'Ngân hàng câu hỏi ôn tập', desc: 'Câu hỏi trắc nghiệm theo từng mảng FI, CO, MM, tích hợp, có giải thích.' },
  { slug: 'thuat-ngu', title: 'Từ điển thuật ngữ', desc: 'Thuật ngữ SAP FICO-MM và từ tương ứng trong kế toán Việt Nam.' },
  { slug: 'tai-lieu', title: 'Tài liệu và nguồn học', desc: 'Nguồn chính thức của SAP, khoá học, cộng đồng, sách và văn bản pháp luật kế toán Việt Nam.' },
];
