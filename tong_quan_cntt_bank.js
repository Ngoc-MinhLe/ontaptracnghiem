// Ngân hàng 80 câu môn Tổng quan CNTT và định hướng nghề nghiệp
const tongQuanCnttBank = [
    {
        "q": "Hệ thống thông tin gồm các thành phần cơ bản",
        "o": [
            "Con người, thủ tục, phần cứng, phần mềm, dữ liệu",
            "Con người, phần cứng, phần mềm, dữ liệu",
            "Con người, thiết bị, phần mềm, dữ liệu",
            "Con người, phần cứng, phần mềm, thông tin"
        ],
        "a": "A"
    },
    {
        "q": "Hệ điều hành là phần mềm",
        "o": [
            "Ứng dụng",
            "Hệ thống",
            "Xử lý đồ họa",
            "Xử lý văn bản"
        ],
        "a": "B"
    },
    {
        "q": "Bộ nhớ ROM là viết tắt của cụm từ nào?",
        "o": [
            "Read Only Memory",
            "Random Memory",
            "Read Only Main Memory",
            "Range Of Motion"
        ],
        "a": "A"
    },
    {
        "q": "Bộ nhớ RAM là viết tắt bởi cụm từ nào?",
        "o": [
            "Random Execute Memory",
            "Random Accept Memory",
            "Random Access Memory",
            "Random Abort Memory"
        ],
        "a": "C"
    },
    {
        "q": "Bộ nhớ trong của máy tính bao gồm",
        "o": [
            "Đĩa cứng, DVD",
            "ROM (Read Only Memory), RAM (Random Access Memory)",
            "ROM (Read Only Memory), RAM (Random Access Memory), Cache",
            "Cache, Đĩa cứng, DVD"
        ],
        "a": "C"
    },
    {
        "q": "Phần cứng (Hardware) trong máy tính là gì?",
        "o": [
            "Các chương trình và dữ liệu",
            "Các thiết bị vật lý cấu tạo nên máy tính",
            "Bộ vi xử lý và chương trình",
            "Các tập tin dữ liệu được lưu trữ"
        ],
        "a": "B"
    },
    {
        "q": "Phần mềm (software) là gì?",
        "o": [
            "Các thiết bị tạo thành máy tính",
            "Các dữ liệu lưu trữ trên bộ nhớ",
            "Là tập hợp các câu lệnh dùng chỉ thị cho máy tính thực hiện các nhiệm vụ nào đó",
            "Là hệ điều hành"
        ],
        "a": "C"
    },
    {
        "q": "Mạng Internet là mạng gì?",
        "o": [
            "Mạng cục bộ LAN",
            "Mạng diện rộng WAN",
            "Mạng toàn cầu",
            "Mạng Client – Server"
        ],
        "a": "C"
    },
    {
        "q": "Thế nào là phần mềm hệ thống?",
        "o": [
            "Các chương trình ứng dụng",
            "Các game, ứng dụng để giải trí",
            "Hệ điều hành và các phần mềm tương tự khác",
            "Chương trình duyệt Web"
        ],
        "a": "C"
    },
    {
        "q": "Dữ liệu là",
        "o": [
            "Các dữ kiện thô, chưa qua xử lý, bao gồm văn bản, số, hình ảnh và âm thanh.",
            "Những dữ kiện đã qua xử lý và có dạng là một sản phẩm hoàn chỉnh",
            "Những dữ kiện đã được hệ thống hóa, có độ chính xác cao, dễ hiểu",
            "Đầu ra của thông tin sau khi được xử lý"
        ],
        "a": "A"
    },
    {
        "q": "World Wide Web là gì?",
        "o": [
            "Là một hệ thống các máy chủ cung cấp thông tin đến bất kỳ các máy tính nào trên Internet có yêu cầu",
            "Là máy dùng để đặt các trang Web trên Internet",
            "Là một dịch vụ của Internet",
            "Là một phương thức kiểm soát tốc độ truy cập"
        ],
        "a": "C"
    },
    {
        "q": "Một hệ thống gồm các mạng máy tính được liên kết với nhau trên phạm vi toàn thế giới được gọi là?",
        "o": [
            "Hyperlink",
            "Internet",
            "Internet Service Provider",
            "Browser"
        ],
        "a": "B"
    },
    {
        "q": "Các thành phần của tên miền được phân cách bằng ký tự nào?",
        "o": [
            "“,” (dấu phẩy)",
            "“;” (dấu chấm phẩy)",
            "“.” (dấu chấm)",
            "“*” (dấu sao)"
        ],
        "a": "C"
    },
    {
        "q": "Tên miền edu. vn được dùng cho?",
        "o": [
            "Chính phủ, các cơ quan hành chính, tổ chức nhà nước trên lãnh thổ Việt Nam",
            "Tất cả các cơ quan, tổ chức",
            "Các đơn vị, tổ chức giáo dục",
            "Các tổ chức phi chính phủ"
        ],
        "a": "C"
    },
    {
        "q": "Business-to-Business (B2B) trong thương mại điện tử",
        "o": [
            "Liên quan đến việc bán sản phẩm hoặc dịch vụ từ doanh nghiệp này sang doanh nghiệp khác",
            "Liên quan đến việc bán sản phẩm hoặc dịch vụ từ doanh nghiệp đến cá nhân",
            "Liên quan đến việc bán sản phẩm hoặc dịch vụ từ cá nhân đến cá nhân",
            "Liên quan đến việc bán sản phẩm hoặc dịch vụ từ cá nhân đến doanh nghiệp"
        ],
        "a": "A"
    },
    {
        "q": "IoT (Internet of Things) là gì?",
        "o": [
            "Internet vạn vật",
            "Trí tuệ nhân tạo",
            "Vạn vật hấp dẫn",
            "Chuyển đổi số"
        ],
        "a": "A"
    },
    {
        "q": "Công việc chuyên viên phân tích dữ liệu (Data Analyst) bao gồm",
        "o": [
            "Tiếp nhận và thu thập dữ liệu",
            "Xử lý và phân tích dữ liệu",
            "Dự báo xu hướng",
            "Tất cả các đáp án"
        ],
        "a": "D"
    },
    {
        "q": "Lập trình viên làm những công việc gì?",
        "o": [
            "Viết mã lệnh trên các công cụ lập trình",
            "Thiết kế phần mềm",
            "Tiếp nhận yêu cầu của khách hàng để thiết kế phần mềm",
            "Triển khai phần mềm"
        ],
        "a": "A"
    },
    {
        "q": "Đâu không phải là công việc của kỹ sư kiểm thử phần mềm?",
        "o": [
            "Thiết kế phần mềm",
            "Đọc các mô tả chi tiết và viết test case",
            "Tìm hiểu dự án",
            "Lên kế hoạch kiểm thử"
        ],
        "a": "A"
    },
    {
        "q": "Đâu không phải là công việc của kỹ sư quản trị mạng?",
        "o": [
            "Vận hành hệ thống mạng",
            "Cấu hình và điều chỉnh hiệu năng hoạt động mạng máy tính",
            "Giải quyết sự cố mạng",
            "Lập trình mạng"
        ],
        "a": "D"
    },
    {
        "q": "Lịch sử hình thành và phát triển công nghệ thông tin được chia làm mấy giai đoạn?",
        "o": [
            "2 giai đoạn",
            "3 giai đoạn",
            "4 giai đoạn",
            "5 giai đoạn"
        ],
        "a": "C"
    },
    {
        "q": "Hệ điều hành đầu tiên có tên là gì?",
        "o": [
            "WINDOWS 3.11",
            "UNIX",
            "DOS",
            "WINDOWS NT"
        ],
        "a": "C"
    },
    {
        "q": "Phần mềm nào sau đây không phải là hệ điều hành?",
        "o": [
            "Windows",
            "Microsoft 365",
            "DOS",
            "Linux"
        ],
        "a": "B"
    },
    {
        "q": "Máy tính cá nhân đầu tiên của IBM có tên là “Acorn” được giới thiệu vào năm nào?",
        "o": [
            "Năm 1981",
            "Năm 1982",
            "Năm 1983",
            "Năm 1984"
        ],
        "a": "A"
    },
    {
        "q": "Phần mềm bản quyền là gì?",
        "o": [
            "Phần mềm có thể download, chia sẻ tự do",
            "Phải mất phí khi sử dụng",
            "Phần mềm được crack",
            "Phần mềm được chia sẻ có kèm license"
        ],
        "a": "B"
    },
    {
        "q": "Hacker mũ đen là gì?",
        "o": [
            "Là người có kỹ năng, chuyên môn cao trong một số lĩnh vực công nghệ thông tin và khả năng xâm nhập vào hệ thống máy tính",
            "Là người chỉnh sửa phần mềm với mục đích xấu",
            "Là người chuyên tắn công các hệ thống máy tính, hệ thống mạng",
            "Là người chuyên đánh cấp thông tin của các tổ chức"
        ],
        "a": "A"
    },
    {
        "q": "Hệ điều hành MS DOS ra đời vào năm nào?",
        "o": [
            "Năm 1985",
            "Năm 1982",
            "Năm 1983",
            "Năm 1984"
        ],
        "a": "B"
    },
    {
        "q": "Người theo nghành thiết kế và lập trình cần có những đặc điểm",
        "o": [
            "Kiên trì, đam mê",
            "Tư duy logic và chính xác",
            "Khả năng tự học, sáng tạo, khả năng đọc hiểu tiếng anh",
            "Tất cả những đặc điểm"
        ],
        "a": "D"
    },
    {
        "q": "Để trở thành một lập trình viên, em cần chuẩn bị những kiến thức, kĩ năng gì?",
        "o": [
            "Biết cách tự học",
            "Học tiếng Anh chuyên ngành",
            "Học và nâng cao kĩ thuật chuyên môn",
            "Tất cả các đáp án"
        ],
        "a": "D"
    },
    {
        "q": "Nhóm nghề thiết kế và lập trình sẽ làm ở đâu?",
        "o": [
            "Khối doanh nghiệp tư nhân",
            "Khối cơ quan nhà nước",
            "Làm cho các công ty chuyên về IT",
            "Tất cả các đáp án"
        ],
        "a": "D"
    },
    {
        "q": "Định hướng nghề dựa trên",
        "o": [
            "Khả năng, sở thích, nguyện vọng của bản thân kết hợp với đặc điểm nghành nghề",
            "Mức lương của nghành nghề",
            "Nguyện vọng của gia đình",
            "Theo số đông bạn bè"
        ],
        "a": "A"
    },
    {
        "q": "Sinh viên nghành công nghệ thông tin có thể làm việc ở các vị trí:",
        "o": [
            "Lập trình viên",
            "Cán bộ nghiên cứu, giảng dạy về công nghệ thông tin",
            "Kiểm thử viên phần mềm",
            "Tất cả các đáp án"
        ],
        "a": "D"
    },
    {
        "q": "Một địa chỉ email đầy đủ tồn tại trên mạng internet là một địa chỉ?",
        "o": [
            "Có thể trùng địa chỉ của người khác",
            "Duy nhất và không trùng với địa chỉ của bất kỳ người nào",
            "Có thể trùng địa chỉ với người ở quốc gia khác",
            "Có thể trùng địa chỉ nhưng khác máy chủ"
        ],
        "a": "B"
    },
    {
        "q": "Thông số HDD 1.0TB có nghĩa là gì?",
        "o": [
            "Tần số màn hình của máy tính",
            "Thông số về bộ nhớ ngoài của máy tính",
            "Thông số về CPU (Central Processing Unit) của máy tính",
            "Thông số về bộ nhớ trong của máy tính"
        ],
        "a": "B"
    },
    {
        "q": "Phát biểu nào sau đây là không đúng?",
        "o": [
            "Màn hình, máy in, loa là thiết bị ra",
            "Máy quét, webcam, bàn phím là thiết bị vào",
            "Modem, màn hình cảm ứng là thiết bị vào/ra",
            "ROM, Ram, hard disk là bộ nhớ trong"
        ],
        "a": "D"
    },
    {
        "q": "DDR RAM (Double Data Rate RAM) là thiết bị gì?",
        "o": [
            "Bộ nhớ chỉ có thể đọc của máy tính",
            "Bộ nhớ ngoài của máy tính",
            "Thiết bị vào của máy tính",
            "Bộ nhớ trong truy cập ngẫu nhiên của máy tính"
        ],
        "a": "D"
    },
    {
        "q": "Thiết bị HDD (Hard Disk Drive) là?",
        "o": [
            "Bộ vi xử lý",
            "Bộ nhớ trong",
            "Ổ đĩa cứng thuộc nhóm bộ nhớ ngoài",
            "Bộ nhớ đệm"
        ],
        "a": "C"
    },
    {
        "q": "Phát biểu nào sau đây không đúng về bộ nhớ ngoài?",
        "o": [
            "Mất dữ liệu khi mất điện",
            "Kết nối gián tiếp với bo mạch chủ",
            "Đọc ghi dữ liệu sử dụng từ tính hoặc chip nhớ",
            "Chứa hệ điều hành và các phần mềm ứng dụng"
        ],
        "a": "A"
    },
    {
        "q": "Phát biểu nào sau đây không đúng về bộ nhớ RAM?",
        "o": [
            "Là bộ nhớ trong",
            "Kết nối với bo mạch chủ gián tiếp qua cable",
            "Có thể nâng cấp",
            "Tốc độ xử lý dữ liệu nhanh hơn nếu có RAM lớn hơn"
        ],
        "a": "B"
    },
    {
        "q": "Chat GPT (Generative Pre-trained Transformer), Bing Chat, Google Bard là",
        "o": [
            "Phần mềm hệ thống",
            "Phần mềm xử lý ảnh",
            "Công cụ chat bot phổ biến",
            "Trò chơi điện tử"
        ],
        "a": "C"
    },
    {
        "q": "Các hệ điều hành máy tính thông dụng hiện nay thường được lưu trữ ở đâu?",
        "o": [
            "Bộ nhớ trong",
            "Bộ nhớ ngoài",
            "Bộ nhớ ROM",
            "Bộ nhớ RAM"
        ],
        "a": "B"
    },
    {
        "q": "Theo mô hình thác nước trong quy trình phát triển một phần mềm thì bước nào là quan trọng nhất?",
        "o": [
            "Phân tích thiết kế",
            "Viết Code",
            "Khảo sát, xác định yêu cầu",
            "Kiểm thử"
        ],
        "a": "C"
    },
    {
        "q": "Yếu tố nào không phải là trách nhiệm của người làm việc trong lĩnh vực bảo mật hệ thống thông tin?",
        "o": [
            "Ngăn chặn truy cập trái phép",
            "Thiết kế và triển khai giải pháp bảo mật",
            "Cài đặt hệ điều hành cho máy tính",
            "Xử lý sự cố bảo mật"
        ],
        "a": "C"
    },
    {
        "q": "Điều nào đúng theo luật sở hữu trí tuệ?",
        "o": [
            "Bẻ khóa phần mềm để sử dụng",
            "Có thể chia sẻ, phân phối phần mềm mã nguồn mở",
            "Sao chép các phần mềm có bản quyền sử dụng",
            "Phân phối phần mềm có tác quyền"
        ],
        "a": "B"
    },
    {
        "q": "Ứng dụng của Chat GPT",
        "o": [
            "Nhân cách hóa cuộc trò chuyện, đưa ra các đề xuất, hỗ trợ học ngoại ngữ",
            "Thay thế lao động chân tay có tính lặp đi lặp lại",
            "Hỗ trợ học ngoại ngữ",
            "Tất cả các ý"
        ],
        "a": "A"
    },
    {
        "q": "Những công việc phổ biến trong ngành phân tích dữ liệu",
        "o": [
            "Chuyên gia phân tích dữ liệu, kỹ sư khoa học dữ liệu, chuyên gia phân tích trí tuệ doanh nghiệp",
            "Thực hiện kiểm thử phần mềm",
            "Chuyên gia phân tích trí tuệ doanh nghiệp",
            "Tất cả các ý"
        ],
        "a": "A"
    },
    {
        "q": "Các máy tính kết nối thành mạng máy tính nhằm mục tiêu?",
        "o": [
            "Tăng tính bảo mật của thông tin trong máy",
            "Hạn chế virus",
            "Tăng khả năng chia sẻ dữ liệu",
            "Tăng tốc độ hoạt động của máy"
        ],
        "a": "C"
    },
    {
        "q": "Yêu cầu cơ bản nào sau đây không thuộc về nhà quản trị mạng và hệ thống?",
        "o": [
            "Thiết kế, lắp đặt và quản trị hệ thống mạng",
            "Đảm bảo an toàn hệ thống và dữ liệu",
            "Sử dụng công cụ kỹ thuật để chẩn đoán sự cố",
            "Phát triển và triển khai phần mềm ứng dụng"
        ],
        "a": "D"
    },
    {
        "q": "Ngành học nào tập trung vào việc phát triển phần mềm và quy trình triển khai sản phẩm phần mềm?",
        "o": [
            "Khoa học máy tính",
            "An toàn thông tin",
            "Công nghệ phần mềm",
            "Mạng máy tính"
        ],
        "a": "C"
    },
    {
        "q": "AI (Artificial Intelligence) có thể ảnh hưởng đến việc làm như thế nào?",
        "o": [
            "Tạo ra nhiều công việc truyền thống hơn",
            "Hoàn toàn không ảnh hưởng đến việc làm",
            "Có thể tạo ra công việc mới nhưng cũng thay thế nhiều công việc hiện tại",
            "Chỉ ảnh hưởng đến các công việc trong lĩnh vực công nghệ"
        ],
        "a": "C"
    },
    {
        "q": "Đâu không phải là công việc của chuyên viên truyền thông đa phương tiện?",
        "o": [
            "Thiết kế nội dung truyền hình, kỹ xảo điện ảnh",
            "Thiết kế quảng cáo, nhãn hiệu sản phầm, làm phim",
            "Thiết kế giao diện website, phần mềm",
            "Viết code, lập trình game, hoạt hình"
        ],
        "a": "D"
    },
    {
        "q": "Đâu không phải là công việc của kỹ sư quản trị cơ sở dữ liệu?",
        "o": [
            "Cài đặt, vận hành hệ thống mạng",
            "Thiết kế cấu trúc để lưu trữ và truy cập dữ liệu",
            "Giám sát các hoạt động và tình huống phát sinh với cơ sở dữ liệu",
            "Cài đặt hệ thống quản lý cơ sở dữ liệu"
        ],
        "a": "A"
    },
    {
        "q": "E-Govermment là:",
        "o": [
            "Ngân hàng số",
            "Y tế số",
            "Doanh nghiếp số",
            "Chính phủ điện tử"
        ],
        "a": "D"
    },
    {
        "q": "Trí tuệ nhân tạo (AI) là gì?",
        "o": [
            "Khả năng của máy tính thực hiện các công việc cơ học",
            "Khả năng của máy tính thực hiện các công việc trí tuệ của con người",
            "Khả năng của máy tính chơi trò chơi",
            "Khả năng của máy tính xử lý dữ liệu nhanh hơn"
        ],
        "a": "B"
    },
    {
        "q": "Theo em hiện tại AI (Artificial Intelligence) không có khả năng nào sau đây?",
        "o": [
            "Dịch thuật",
            "Phân biệt được màu sắc",
            "Làm thơ",
            "Phân biệt mùi vị"
        ],
        "a": "D"
    },
    {
        "q": "Định nghĩa IoT (Internet of Things) là gì?",
        "o": [
            "Internet of Things là một mạng lưới được cấu thành từ nhiều thiết bị kết nối để thu thập, chia sẻ và xử lý thông tin",
            "IoT là bộ phận chịu trách nhiệm thu thập dữ liệu và chuyển đổi chúng thành định dạng dễ đọc được",
            "IoT là phần mềm giúp điều khiển các thiết bị thông minh",
            "IoT là cảm biến, các thiết bị phần cứng thông minh"
        ],
        "a": "A"
    },
    {
        "q": "Đối tượng nào sau đây không thể kết nối vào IoT?",
        "o": [
            "Camera",
            "Điện thoại",
            "Con người",
            "Máy Tính"
        ],
        "a": "C"
    },
    {
        "q": "Lý do gì khiến chuyên gia quản trị hệ thống cần hiểu về luật pháp và quy định?",
        "o": [
            "Để phát triển ứng dụng di động",
            "Để tạo ra trò chơi điện tử",
            "Để tuân thủ các quy định về bảo mật thông tin",
            "Để viết sách"
        ],
        "a": "C"
    },
    {
        "q": "Phát biểu nào sau đây không đúng đối với ngành Công nghệ thông tin?",
        "o": [
            "Có tốc độ phát triển nhanh, không ngừng đổi mới, đổi mới từng ngày, từng giờ",
            "Không sợ bị đào thải ngay cả khi không cần làm mới kiến thức của bản thân",
            "Môi trường làm việc căng thẳng, đòi hỏi tư duy, tập trung cao độ để hạn chế lỗi",
            "Cạnh tranh gay gắt, lĩnh vực quy tụ nhiều nhân lực giỏi trên thế giới"
        ],
        "a": "B"
    },
    {
        "q": "Hành vi nào sau đây vi phạm đạo đức, pháp luật và văn hoá khi sử dụng mạng.",
        "o": [
            "Nghe nhạc mà không trả phí.",
            "Mua bản quyền phần mềm.",
            "Chơi game online.",
            "Đưa thông tin lên mạng"
        ],
        "a": "A"
    },
    {
        "q": "Phát biểu nào sau đây không đúng?",
        "o": [
            "Sinh viên tốt nghiệp ngành công nghệ thông tin không có cơ hội tìm kiếm việc làm trong lĩnh vực tài chính",
            "Công việc của lập trình viên là viết các dòng lệnh bằng một ngôn ngữ lập trình",
            "Phần mềm ứng dụng cần nâng cấp, chỉnh sửa để đáp ứng sự thay đổi mới của công nghệ số.",
            "Để thiết kế và lập trình giỏi thì cần giỏi Toán và thành thạo Tiếng Anh."
        ],
        "a": "A"
    },
    {
        "q": "Tình huống nào sau đây cần có nguồn nhân lực phát triển phần mềm?",
        "o": [
            "Tổ chức hoặc doanh nghiệp muốn áp dụng công nghệ số để phục vụ quản lí, sản xuất hay kinh doanh.",
            "Tổ chức hoặc doanh nghiệp muốn có thêm nguồn nhân lực.",
            "Tổ chức hoặc doanh nghiệp muốn mở rộng thị trường kinh doanh",
            "Tổ chức hoặc doanh nghiệp muốn đầu tư thêm máy móc thiết bị để sản xuất."
        ],
        "a": "A"
    },
    {
        "q": "Vì sao nghề thiết kế và lập trình đang được nhiều bạn trẻ yêu thích tin học ưu tiên lựa chọn?",
        "o": [
            "Cơ hội việc làm cao. Hiện nay nhiều công ty, doanh nghiệp đang số hoá, áp dụng nhiều công nghệ hiện đại phục vụ cho quản lí sản xuất",
            "Ngành nghề thú vị, thu hút nhiều bạn trẻ đam mê",
            "Ngày càng nhiều bạn trẻ yêu thích và đam mê với công việc lập trình.",
            "Tất cả các đáp án"
        ],
        "a": "D"
    },
    {
        "q": "Tại sao nhu cầu về chuyên gia bảo mật thông tin ngày càng tăng?",
        "o": [
            "Do sự phát triển của lĩnh vực giải trí",
            "Do nguy cơ tấn công mạng ngày càng phức tạp",
            "Do sự phát triển của thể thao điện tử",
            "Do nhu cầu về game trực tuyến"
        ],
        "a": "B"
    },
    {
        "q": "Phát biểu nào SAI về mạng máy tính?",
        "o": [
            "Kết nối các máy tính với nhau sẽ tạo thành mạng máy tính",
            "Máy chủ luôn là máy cung cấp các dịch vụ cho ngừi dùng (máy khách)",
            "Máy tính bắt buộc phải tham gia vào mạng mới hoạt động được",
            "Là sự kết hợp các máy tính lại với nhau thông qua các thiết bị nối kết mạng và phương tiện truyền thông (giao thức mạng, môi trường truyền dẫn) để trao đổi thông tin qua lại với nhau"
        ],
        "a": "C"
    },
    {
        "q": "Thông số HDD 1.0TB có nghĩa là gì?",
        "o": [
            "Tần số màn hình của máy tính là 1.0 TB",
            "Bộ nhớ ngoài ổ cứng HDD của máy tính có dung lượng 1.0 TB",
            "Thông số về CPU (Central Processing Unit) của máy tính",
            "Bộ nhớ trong của máy tính có dung lượng 1.0 TB"
        ],
        "a": "B"
    },
    {
        "q": "Phát biểu nào chính xác nhất khi nâng cấp RAM (Random Access Memory) cho máy tính?",
        "o": [
            "Gắn càng nhiều RAM máy tính chạy càng nhanh",
            "Tùy thuộc vào khả năng hỗ trợ của hệ thống phần cứng và phần mềm",
            "Tốc độ bus RAM càng lớn máy tính chạy càng nhanh",
            "Không cho phép người dùng nâng cấp RAM"
        ],
        "a": "B"
    },
    {
        "q": "Phát biểu nào sau về thông tin là đúng?",
        "o": [
            "Là tập hợp các dữ liệu thô",
            "Là các tệp dữ liệu trong máy tính",
            "Là tập hợp các dữ liệu đã qua xử lý",
            "Là các dữ liệu dạng văn bản, số"
        ],
        "a": "B"
    },
    {
        "q": "Thông số DDRAM 2x 4GB/1600 có nghĩa là gì?",
        "o": [
            "Tần số màn hình của máy tính là 1600",
            "Thông số về bộ nhớ ngoài của máy tính là 4GB",
            "Tôc độ CPU (Central Processing Unit) của máy tính là 1600",
            "Thông số về bộ nhớ trong của máy tính"
        ],
        "a": "D"
    },
    {
        "q": "Một trong những ưu điểm của giao tiếp trong không gian mạng là gì?",
        "o": [
            "Chi phí cao",
            "Khó khăn trong việc tìm kiếm thông tin",
            "Mở rộng kết nối xã hội",
            "Thiếu sự bảo mật"
        ],
        "a": "C"
    },
    {
        "q": "Giao thức nào sau đây được dùng để truyền tải tệp?",
        "o": [
            "HTTP",
            "SMTP",
            "FTP",
            "WAP"
        ],
        "a": "C"
    },
    {
        "q": "Hệ điều hành được khởi động",
        "o": [
            "Trước khi các chương trình ứng dụng được thực hiện",
            "Trong khi các chương trình ứng dụng được thực hiện",
            "Sau khi các chương trình ứng dụng được thực hiện",
            "Không cần khởi động hệ điều hành"
        ],
        "a": "A"
    },
    {
        "q": "Hệ thống AI chẩn đoán y tế sử dụng phương pháp nào để đưa ra quyết định?",
        "o": [
            "Dựa vào cảm xúc của người dùng",
            "Sử dụng tri thức về hình ảnh y khoa và các triệu chứng",
            "Sử dụng chỉ các dữ liệu âm thanh.",
            "Dự đoán dựa trên cảm giác trực giác"
        ],
        "a": "B"
    },
    {
        "q": "Trợ lý ảo như Siri hay Google Assistant sử dụng công nghệ nào để hoạt động?",
        "o": [
            "Nhận dạng hình ảnh",
            "Xử lý ngôn ngữ tự nhiên và nhận dạng giọng nói",
            "Phân tích dữ liệu lớn",
            "Học sâu (deep learning) để chơi trò chơi điện tử"
        ],
        "a": "B"
    },
    {
        "q": "Một trong những cảnh báo về quyền riêng tư liên quan đến AI (Artificial Intelligence) là gì?",
        "o": [
            "AI không liên quan đến quyền riêng tư",
            "AI có thể bảo vệ dữ liệu cá nhân một cách tuyệt đối",
            "AI có thể sử dụng thông tin cá nhân vào mục đích xấu",
            "AI không thể truy cập vào dữ liệu cá nhân"
        ],
        "a": "C"
    },
    {
        "q": "Vì sao lại nói sự phát triển của AI (Artificial Intelligence) kéo theo rủi ro về an ninh, an toàn?",
        "o": [
            "Nhiều ứng dụng AI hoạt động dựa vào việc thu thập một lượng lớn dữ liệu cá nhân, điều này làm tăng mối lo ngại về quyền riêng tư có khả năng bị lạm dụng",
            "Phần lớn các ứng dụng AI hiện nay đều là các “hộp đen”, gây khó khăn cho việc hiểu các quyết định được đưa ra như thế nào, dẫn đến việc thiếu trách nhiệm giải trình để đảm bảo tính minh bạch",
            "AI có khả năng tự động hoá nhiều công việc, dẫn đến tình trạng thất nghiệp và tạo nên nhiều nguy cơ cho sự phát triển xã hội.",
            "Nhiều ứng dụng AI được xây dựng và triển khai trực tuyến nên có thể bị xâm nhập hoặc tấn công thay đổi dữ liệu và mô hình dẫn đến những quyết định không chính xác do AI đưa ra"
        ],
        "a": "A"
    },
    {
        "q": "Một cảnh báo về ứng dụng AI (Artificial Intelligence) là gì?",
        "o": [
            "Tăng cường bảo mật dữ liệu",
            "Tạo ra nhiều việc làm mới",
            "Đe dọa an ninh hệ thống",
            "Giảm bớt sự phân biệt đối xử"
        ],
        "a": "C"
    },
    {
        "q": "Bên những lợi ích to lớn, sự phát triển của AI (Artificial intelligence) không kéo theo nguy cơ cần cảnh báo nào ?",
        "o": [
            "Áp lực thất nghiệp",
            "Các hệ chuyên gia ngày càng thông minh.",
            "Ảnh hưởng quyền riêng tư",
            "Rủi ro về an ninh, an toàn."
        ],
        "a": "B"
    },
    {
        "q": "Mức độ tăng trưởng nhân lực trong ngành công nghệ thông tin là do yếu tố nào?",
        "o": [
            "Sự phát triển của ngành nông nghiệp",
            "Cuộc cách mạng công nghiệp 4.0",
            "Sự giảm sút trong ngành công nghiệp",
            "Tăng trưởng trong ngành thời trang"
        ],
        "a": "B"
    },
    {
        "q": "AI tạo ra các nội dung giả giống như thật được gọi là gì?",
        "o": [
            "AI yếu",
            "Học máy",
            "AI mạnh",
            "Deepfake"
        ],
        "a": "D"
    }
];
