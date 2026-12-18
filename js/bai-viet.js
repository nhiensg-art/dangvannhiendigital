window.CDS = window.CDS || {};
CDS.chuyenMucBV = [
    { id: "chuyen-doi-so", ten: "Chuyển đổi số" },
    { id: "ai-cong-nghe", ten: "AI và công nghệ mới" },
    { id: "giai-phap-viettel", ten: "Giải pháp Viettel" },
    { id: "an-toan-thong-tin", ten: "An toàn thông tin" }
];
CDS.nguonBV = { ten: "dangvannhien.com", url: "https://dangvannhien.com", ngayDoc: "2026-12-16" };
CDS.baiViet = [
    {
        id: "ky-hop-dong-tu-xa",
        chuyenMuc: "chuyen-doi-so",
        tieuDe: "Ký hợp đồng không cần gặp mặt: chữ ký số từ xa và hợp đồng điện tử",
        ngay: "2026-12-16",
        tomTat: "Hợp đồng giấy phải in, chuyển phát, gặp trực tiếp và khó tra cứu về sau. Chữ ký số và hợp đồng điện tử giải quyết đúng mấy chỗ này.",
        anhTu: "vcontract",
        soanBoi: "tro-ly",
        duyet: true,
        ngayDuyet: "2026-12-17",
        noiDung: [
            "Một hợp đồng giấy đi qua nhiều bước: in, ký, đóng dấu, gửi chuyển phát, chờ bên kia ký lại, rồi cất vào tủ. Khi cần tìm lại, lại mất thêm thời gian. Đối tác ở xa thì càng chậm.",
            "Chuyển sang ký điện tử cần hai thứ: chữ ký số để ký, và một hệ thống để tạo, gửi, lưu hợp đồng.",
            { h: "Chữ ký số: chọn hình thức phù hợp" },
            "Chữ ký số Viettel-CA có ba hình thức: USB Token, HSM (ký trên máy chủ, dành cho tổ chức) và Mobile CA (ký trên điện thoại). Dùng cho kê khai thuế, hải quan, hóa đơn điện tử, bảo hiểm xã hội điện tử. Cấp mới hoặc gia hạn theo kỳ 1, 2, 3 năm.",
            "Nếu người ký hay di chuyển, MySign là lựa chọn gọn: chữ ký số từ xa, ký trên điện thoại, không cần USB Token. Đơn vị có phần mềm riêng có thể tích hợp MySign qua API, có tài liệu hướng dẫn trực tuyến.",
            { h: "Hợp đồng điện tử vContract" },
            "vContract là giải pháp hợp đồng điện tử của Viettel. Doanh nghiệp khởi tạo hợp đồng, gửi cho khách hàng, đối tác qua email hoặc tin nhắn; hai bên ký qua internet; hợp đồng được lưu và tra cứu trên hệ thống. Có nhiều cách ký: ký số (USB Token, Cloud CA, Mobile CA), mã OTP, eKYC, ký ảnh. Có ứng dụng trên điện thoại.",
            { h: "Trước khi chuyển sang ký điện tử" },
            { ds: [
                    "Liệt kê loại hợp đồng, tài liệu sẽ ký điện tử trước: hợp đồng bán hàng, phụ lục, biên bản nghiệm thu…",
                    "Chọn cách ký theo mức quan trọng của giao dịch, và đối chiếu với quy định về giao dịch điện tử hiện hành cùng bộ phận pháp chế của đơn vị.",
                    "Thống nhất với đối tác về cách ký và cách gửi nhận trước khi áp dụng.",
                    "Ban hành quy định nội bộ: ai được ký, ai được xem, lưu ở đâu."
                ] },
            "Anh chị muốn thử quy trình ký điện tử trên một loại hợp đồng trước, tôi sẽ hướng dẫn từng bước."
        ],
        spLienQuan: ["vcontract", "mysign", "viettel-ca"],
        nguonThamKhao: [
            { ten: "Hợp đồng điện tử vContract – shop.viettel.vn", url: "https://shop.viettel.vn/v-contract" },
            { ten: "MySign – shop.viettel.vn", url: "https://shop.viettel.vn/mysign" },
            { ten: "Chữ ký số Viettel-CA – shop.viettel.vn", url: "https://shop.viettel.vn/viettel-ca" }
        ]
    },
    {
        id: "phuong-xa-bat-dau-tu-dau",
        chuyenMuc: "chuyen-doi-so",
        tieuDe: "Chuyển đổi số ở phường, xã: nên bắt đầu từ đâu?",
        ngay: "2026-12-16",
        tomTat: "Không bắt đầu bằng việc mua thật nhiều phần mềm. Bắt đầu từ chỗ người dân và cán bộ mất nhiều thời gian nhất: nộp hồ sơ, ký hồ sơ và tra cứu thẩm quyền.",
        anhTu: "dich-vu-cong-mot-cua-dien-tu",
        soanBoi: "tro-ly",
        duyet: true,
        ngayDuyet: "2026-12-17",
        noiDung: [
            "Sau sắp xếp chính quyền địa phương hai cấp, nhiều phường, xã có địa bàn rộng hơn và nhiều việc hơn trước. Câu hỏi đặt ra không phải là cần bao nhiêu phần mềm, mà là việc nào nên làm trước để người dân đỡ đi lại và cán bộ đỡ vất vả.",
            "Tôi gợi ý bắt đầu từ ba việc. Cả ba đều đã có công cụ Viettel đang cung cấp.",
            { h: "1. Người dân nộp hồ sơ, theo dõi hồ sơ trên mạng" },
            "Giải pháp dịch vụ công và một cửa điện tử của Viettel (Viettel Public Service Cloud) gồm hai phần. Phía người dân, doanh nghiệp: nộp hồ sơ trực tuyến, thanh toán phí trực tuyến, tra cứu tình trạng xử lý. Phía cán bộ: hướng dẫn thủ tục, tiếp nhận hồ sơ nộp trực tuyến và trực tiếp, chuyển hồ sơ, liên thông xử lý, trả kết quả và xem báo cáo thống kê trên cùng một hệ thống.",
            "Lợi ích dễ thấy nhất: người dân không phải đến nhiều lần chỉ để hỏi hồ sơ đã đến đâu; lãnh đạo theo dõi được tiến độ từng hồ sơ.",
            { h: "2. Người dân ký hồ sơ ngay trên điện thoại" },
            "Nộp hồ sơ trên mạng thường vướng ở khâu ký. MySign là chữ ký số từ xa của Viettel: ký trực tuyến trên điện thoại, chỉ cần Internet, không cần USB Token hay SIM CA. Theo trang Viettel, MySign dùng được cho nhiều giao dịch điện tử, trong đó có dịch vụ công trực tuyến. Người dùng đăng ký ngay trên ứng dụng MySign bằng cách chụp giấy tờ tùy thân, ảnh chân dung và xác nhận điều khoản.",
            { h: "3. Cán bộ tra cứu thẩm quyền nhanh, có dẫn chiếu văn bản" },
            "Khi vận hành mô hình mới, cán bộ thường phải tra nhiều quy định để biết việc nào thuộc thẩm quyền của mình. Viettel AI đã giới thiệu trợ lý ảo cho cán bộ, công chức: gõ câu hỏi về phân cấp, phân quyền, phân định thẩm quyền, hệ thống trả lời kèm dẫn chiếu văn bản để cán bộ kiểm tra lại. Dùng được trên máy tính, điện thoại, máy tính bảng.",
            { ghi: "Thông tin về trợ lý ảo lấy từ bài tin ngày 30/06/2025 của Viettel AI, chưa phải trang giới thiệu sản phẩm. Phần hỏi đáp pháp luật chung được bài tin nêu là kế hoạch, chưa phải tính năng đã có." },
            { h: "Cách làm để có kết quả sớm" },
            { ds: [
                    "Chọn một vài thủ tục người dân làm nhiều nhất để đưa lên mạng trước, không dàn trải.",
                    "Bố trí người hướng dẫn tại bộ phận một cửa trong thời gian đầu, nhất là cho người lớn tuổi.",
                    "Ghi lại số hồ sơ nộp trực tuyến và thời gian xử lý trước và sau khi áp dụng, để biết cách làm có hiệu quả không.",
                    "Với trợ lý ảo, cán bộ luôn đối chiếu câu trả lời với văn bản được dẫn chiếu trước khi áp dụng."
                ] },
            "Anh chị ở phường, xã muốn khảo sát hiện trạng và chọn việc làm trước, tôi sẵn sàng cùng làm."
        ],
        spLienQuan: ["dich-vu-cong-mot-cua-dien-tu", "mysign", "tro-ly-ao-can-bo-cong-chuc"],
        nguonThamKhao: [
            { ten: "Viettel Public Service Cloud – solutions.viettel.vn", url: "https://solutions.viettel.vn/en/vi/chinh-phu-so/viettel-public-service-cloud-vps-cloud.html" },
            { ten: "MySign – shop.viettel.vn", url: "https://shop.viettel.vn/mysign" },
            { ten: "Trợ lý ảo cán bộ, công chức – bài tin của Viettel AI (30/06/2025)", url: "https://viettelai.vn/en/tin-tuc/tro-ly-ao-can-bo-cong-chuc-giai-phap-tra-cuu-tham-quyen-tuc-thi-cho-chinh-quyen-2-cap" }
        ]
    },
    {
        id: "ho-kinh-doanh-hoa-don-so-sach",
        chuyenMuc: "giai-phap-viettel",
        tieuDe: "Hộ kinh doanh: bán hàng, hóa đơn, sổ sách nên gom về một chỗ",
        ngay: "2026-12-16",
        tomTat: "Hộ kinh doanh nộp thuế theo phương pháp kê khai phải xuất hóa đơn, ghi sổ và kê khai đều đặn. Ba công cụ Viettel giúp việc này, chọn theo cách anh chị đang bán hàng.",
        anhTu: "tendoo",
        soanBoi: "tro-ly",
        duyet: true,
        ngayDuyet: "2026-12-17",
        noiDung: [
            "Khi nộp thuế theo phương pháp kê khai, hộ kinh doanh có ba việc phải làm đều đặn: xuất hóa đơn điện tử, ghi sổ kế toán và kê khai thuế. Phần lớn hộ kinh doanh không có kế toán riêng. Nếu bán hàng một nơi, xuất hóa đơn một nơi, ghi sổ một nơi, cùng một đơn hàng sẽ phải nhập nhiều lần và dễ lệch số.",
            "Cách làm gọn nhất là để dữ liệu đi theo một đường: bán hàng xong thì có hóa đơn, có hóa đơn thì vào sổ.",
            { h: "Tendoo: quản lý bán hàng, có sẵn hóa đơn và sổ sách" },
            "Tendoo là nền tảng quản lý bán hàng của Viettel cho doanh nghiệp nhỏ và vừa, hộ kinh doanh, hợp tác xã. Theo trang chính thức, Tendoo quản lý bán hàng đa kênh, kiểm soát tồn kho, liên kết vận chuyển, tự làm báo cáo kinh doanh, hỗ trợ xuất hóa đơn điện tử, sổ sách kế toán và kê khai thuế, kết nối sàn thương mại điện tử, có trợ lý ảo AI.",
            { h: "SInvoice: chỉ cần hóa đơn điện tử" },
            "SInvoice là hóa đơn điện tử của Viettel: lập, gửi, điều chỉnh hóa đơn, ký bằng chữ ký số, truyền nhận dữ liệu với cơ quan Thuế, có cổng tra cứu cho người mua. SInvoice có hóa đơn khởi tạo từ máy tính tiền và tích hợp được với phần mềm bán hàng, kế toán anh chị đang dùng.",
            { h: "vESS: cần sổ sách kế toán đầy đủ" },
            "vESS-PMKT là phần mềm kế toán dành cho hộ kinh doanh, cá nhân kinh doanh: có sẵn 7 sổ kế toán, 4 loại phiếu, 1 loại chứng từ; lập và ký số hóa đơn ngay trên phần mềm; theo dõi đơn hàng, kho, công nợ nhà cung cấp, dòng tiền. Không cần cài đặt hay máy chủ, chỉ cần máy tính có Internet. Có thể mua riêng phần mềm kế toán hoặc trọn bộ kèm chữ ký số và hóa đơn điện tử.",
            { h: "Chọn thế nào cho đúng" },
            { ds: [
                    "Bán ở cửa hàng và trên mạng, cần quản lý kho, đơn hàng: bắt đầu từ Tendoo.",
                    "Đã có phần mềm bán hàng, chỉ cần xuất hóa đơn đúng quy định: SInvoice.",
                    "Cần sổ sách, chứng từ kế toán đầy đủ, tách bạch: vESS, có thể dùng kèm SInvoice và chữ ký số Viettel."
                ] },
            { ghi: "Giá từng sản phẩm xem ở bảng giá niêm yết trên trang sản phẩm (lấy từ shop.viettel.vn, có thể thay đổi). Quy định thuế áp dụng cho từng hộ, anh chị nên hỏi cơ quan thuế quản lý trực tiếp." },
            "Anh chị cho tôi biết đang bán hàng thế nào, bán ở đâu, tôi sẽ gợi ý bộ công cụ vừa đủ, không thừa."
        ],
        spLienQuan: ["tendoo", "sinvoice", "vess"],
        nguonThamKhao: [
            { ten: "Tendoo – tendoo.vn", url: "https://tendoo.vn/" },
            { ten: "Hóa đơn điện tử SInvoice – shop.viettel.vn", url: "https://shop.viettel.vn/s-invoice" },
            { ten: "Phần mềm kế toán vESS – shop.viettel.vn", url: "https://shop.viettel.vn/v-ess" }
        ]
    },
    {
        id: "ma-doc-tong-tien",
        chuyenMuc: "an-toan-thong-tin",
        tieuDe: "Mã độc tống tiền: vì sao chỉ cài phần mềm diệt virus là chưa đủ",
        ngay: "2026-12-16",
        tomTat: "Mã độc tống tiền khóa dữ liệu rồi đòi tiền chuộc. Phòng bằng ba lớp: việc làm ngay không tốn tiền, bảo vệ từng máy, và người theo dõi suốt ngày đêm.",
        anhTu: "vcs-ajiant",
        soanBoi: "tro-ly",
        duyet: true,
        ngayDuyet: "2026-12-17",
        noiDung: [
            "Mã độc tống tiền (ransomware) mã hóa dữ liệu trên máy tính, máy chủ rồi đòi tiền để mở khóa. Với một doanh nghiệp, mất dữ liệu kế toán, hợp đồng, khách hàng có thể làm dừng việc nhiều ngày.",
            "Phần mềm diệt virus thông thường chủ yếu nhận ra những mẫu mã độc đã biết. Các cuộc tấn công tinh vi có thể nằm im lâu trong máy trạm, máy chủ trước khi ra tay. Vì vậy cần thêm những lớp bảo vệ khác.",
            { h: "Lớp 1: việc làm ngay, không tốn tiền" },
            { ds: [
                    "Sao lưu dữ liệu quan trọng ra nơi tách khỏi mạng nội bộ, và thử khôi phục định kỳ để chắc bản sao lưu dùng được.",
                    "Cập nhật hệ điều hành, phần mềm đều đặn; gỡ phần mềm không còn dùng.",
                    "Bật xác thực hai lớp cho email và các tài khoản quản trị.",
                    "Không mở tệp đính kèm, đường link lạ, kể cả khi thư có vẻ từ người quen.",
                    "Mỗi người chỉ có quyền vừa đủ với công việc; không dùng chung tài khoản quản trị."
                ] },
            { h: "Lớp 2: bảo vệ ngay tại từng máy" },
            "VCS-aJiant của Viettel Cyber Security là giải pháp bảo vệ điểm cuối (EDR kết hợp EPP). Giải pháp phân tích hành vi theo thời gian thực để phát hiện tấn công có chủ đích, tự động vô hiệu hóa mã độc, kể cả mã độc tống tiền và mã độc không dùng tệp. Khi có sự cố, đội kỹ thuật cô lập máy, tìm nhật ký, dừng tiến trình từ xa, xem lại chuỗi tấn công để tìm nguyên nhân gốc. Quản lý tập trung máy Windows, Linux, macOS.",
            { h: "Lớp 3: có người theo dõi suốt ngày đêm" },
            "Không phải doanh nghiệp nào cũng đủ người để trực an ninh mạng 24 giờ. Viettel SOC247 là dịch vụ trung tâm vận hành an ninh mạng thuê ngoài: giám sát liên tục các lớp hạ tầng, chủ động săn tìm mối đe dọa, xử lý sự cố tại chỗ hoặc từ xa, báo cáo định kỳ theo tuần, tháng.",
            { ghi: "Thông tin về SOC247 lấy từ một bài viết trên trang Viettel Cyber Security, chưa phải trang giới thiệu sản phẩm đầy đủ." },
            "Anh chị muốn rà nhanh mức độ sẵn sàng của đơn vị trước mã độc tống tiền, tôi sẽ kết nối với chuyên gia an toàn thông tin của Viettel."
        ],
        spLienQuan: ["vcs-ajiant", "soc247", "viettel-threat-intelligence"],
        nguonThamKhao: [
            { ten: "VCS-aJiant – viettelsecurity.com", url: "https://viettelsecurity.com/products/vcs-ajiant-en/" },
            { ten: "Dịch vụ SOC – viettelsecurity.com", url: "https://viettelsecurity.com/vi/dich-vu-soc/" }
        ]
    },
    {
        id: "ai-trong-cong-viec",
        chuyenMuc: "ai-cong-nghe",
        tieuDe: "AI trong công việc hằng ngày: dùng ở đâu, dùng thế nào cho đúng",
        ngay: "2026-12-16",
        tomTat: "AI đã đi vào những việc rất cụ thể: tra cứu thẩm quyền cho cán bộ, trả lời cuộc gọi cho tổng đài, hỗ trợ bán hàng. Dùng đúng thì đỡ việc; dùng sai thì thêm rủi ro.",
        anhTu: "tro-ly-ao-can-bo-cong-chuc",
        soanBoi: "tro-ly",
        duyet: true,
        ngayDuyet: "2026-12-17",
        noiDung: [
            "Nói đến AI, nhiều người nghĩ tới thứ gì đó xa vời. Thực tế, AI đang được đưa vào những việc rất cụ thể, lặp lại hằng ngày. Dưới đây là ba ví dụ từ các sản phẩm của Viettel.",
            { h: "Cán bộ: hỏi thẩm quyền, nhận câu trả lời có dẫn chiếu" },
            "Viettel AI đã giới thiệu trợ lý ảo hỗ trợ cán bộ, công chức tra cứu phân cấp, phân quyền, phân định thẩm quyền giữa Chính phủ và chính quyền địa phương hai cấp. Cán bộ gõ câu hỏi, hệ thống trả lời kèm văn bản được dẫn chiếu để kiểm tra lại.",
            { h: "Tổng đài: tự trả lời câu hỏi lặp lại" },
            "Callbot của Viettel AI trả lời và gọi điện tự động: nhận diện ý định trong câu hỏi, chuyển giọng nói thành văn bản và ngược lại, hỗ trợ giọng miền Bắc và miền Nam. Doanh nghiệp tự quản lý kịch bản hội thoại, xem thống kê cuộc gọi. Câu hỏi thường gặp được trả lời cả ngoài giờ, nhân viên dành thời gian cho việc khó hơn.",
            { h: "Bán hàng: trợ lý ảo ngay trong phần mềm" },
            "Nền tảng quản lý bán hàng Tendoo có tích hợp trợ lý ảo AI, đặt cạnh các chức năng bán hàng, tồn kho, hóa đơn, báo cáo.",
            { ghi: "Hai ví dụ đầu lấy từ bài tin của Viettel AI (ngày 30/06/2025 và 30/03/2025), chưa phải trang giới thiệu sản phẩm đầy đủ. Chức năng cụ thể cần xác nhận lại với đơn vị sản phẩm khi triển khai." },
            { h: "Dùng AI thế nào cho đúng" },
            { ds: [
                    "AI hỗ trợ, người quyết định. Câu trả lời quan trọng phải đối chiếu với văn bản gốc.",
                    "Không đưa tài liệu mật, dữ liệu khách hàng lên công cụ AI chưa được đơn vị cho phép.",
                    "Bắt đầu từ việc lặp lại nhiều, quy tắc rõ: tra cứu, trả lời câu hỏi thường gặp, tổng hợp báo cáo.",
                    "Ghi lại những câu AI trả lời sai để chỉnh kịch bản, bổ sung dữ liệu."
                ] },
            "Anh chị muốn thử AI vào một việc cụ thể của đơn vị, tôi sẵn sàng cùng chọn việc phù hợp để làm trước."
        ],
        spLienQuan: ["tro-ly-ao-can-bo-cong-chuc", "viettel-cyberbot", "tendoo"],
        nguonThamKhao: [
            { ten: "Trợ lý ảo cán bộ, công chức – bài tin của Viettel AI (30/06/2025)", url: "https://viettelai.vn/en/tin-tuc/tro-ly-ao-can-bo-cong-chuc-giai-phap-tra-cuu-tham-quyen-tuc-thi-cho-chinh-quyen-2-cap" },
            { ten: "Callbot là gì – bài viết của Viettel AI (30/03/2025)", url: "https://viettelai.vn/en/tin-tuc/callbot-la-gi-giai-phap-tu-dong-hoa-cuoc-goi-tu-viettel-ai" },
            { ten: "Tendoo – tendoo.vn", url: "https://tendoo.vn/" }
        ]
    }
];
