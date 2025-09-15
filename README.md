Trang web kiểm thử: https://magento.softwaretestingboard.com/
Môi trường thực thi: Visual Studio code
Trình duyệt thực thi: Chrome/Safari hoặc các trình duyên liên quan mà Cypress hỗ trợ
Cấu trúc thư mục:
- e2e/featues: chứa các file feature (kịch bản kiểm thử)
- support/ step_definitions: chứa các file js để thử thi kịch bản kiểm thử
- pageObjects: chứa các class POM để tối ưu mã nguồn 
- reports: chứa file báo cáo dưới dạng HTML
- screenshots: chứa ảnh chụp màng hình test case bị lỗi
Hướng dẫn chạy code:
- Chạy 1 file featue: yarn every_test => chọn file feature cần chạy.
- Chạy tất cả file feature: yarn all_test
- Chạy 1 tagname trong 1 file feature: npx cypress run –env TAGS= 'tên_tag_name'
=> sau đó chọn file feature chứa tagname đó. 
VD: npx cypress run –en TAGS= ‘@RF_001’=> chọn file reviewForm.feature.
- Chạy tất cả các test scrip kết hợp in báo cáo Mochawesome: yarn test: with-report 
=> sau đó báo cáo sẽ xuất hiện trong thư mục reports dưới dạng file HTML. 
