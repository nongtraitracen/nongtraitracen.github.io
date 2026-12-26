// CÁCH CHƠI từng trò trong casino (người dùng yêu cầu 26/12/2026). tom: một câu tóm tắt | buoc: từng bước | vd: ví dụ | tra: [tên, được bao nhiêu, bài mẫu] | meo.
// Bài mẫu là số 0..51 như casino.js: c%13 là 0=A..12=K, c/13|0 là chất (bích, cơ, chuồn, rô). Đổi luật ở casino.js thì sửa cả đây.
export const HD={
 may:{tom:'Quay ba trục hình. Ba hình ở giữa giống nhau là trúng.',
  buoc:['Chọn đồng chip: 10, 50 hoặc 100 xu.','Bấm <b>Quay</b>, chờ ba trục dừng lại.','Nhìn hàng giữa. Ba hình giống nhau thì được trả theo bảng.','Chỉ hai quả chanh, hoặc hai quả anh đào, thì được trả lại tiền cược.'],
  vd:'Cược 50 xu, ra ba quả chuông: chuông gấp 25, bạn nhận 1.250 xu.',
  tra:[['Ba số 7','×200'],['Ba kim cương','×60'],['Ba BAR','×40'],['Ba chuông','×25'],['Ba anh đào','×10'],['Ba chanh','×5'],['Hai chanh hoặc hai anh đào','×1']],
  meo:['Trò này hoàn toàn may rủi, lượt trước không ảnh hưởng lượt sau.']},
 rou:{tom:'Đoán bi sẽ rơi vào số nào trên bánh quay, từ 0 tới 36.',
  buoc:['Chọn đồng chip.','Chạm vào ô muốn đặt: một số, màu, chẵn lẻ hoặc một nhóm số. Chạm thêm thì cược thêm. Đặt nhiều ô một lúc cũng được.','Bấm <b>Quay</b>. Bi dừng ở số nào thì mọi ô có số đó đều trúng.','Lần sau muốn đặt y hệt thì bấm <b>Đặt lại</b>.'],
  vd:'Đặt 50 xu vào Đỏ và 10 xu vào số 7. Bi vào số 7 (đỏ): Đỏ trả 100, số 7 trả 360, tổng 460 xu.',
  tra:[['Đúng một số','×36'],['Nhóm 12 số','×3'],['Đỏ hoặc Đen','×2'],['Chẵn hoặc Lẻ','×2'],['1 tới 18, hoặc 19 tới 36','×2']],
  meo:['Số 0 không tính là đỏ, đen, chẵn hay lẻ. Bi vào 0 thì chỉ ai đặt số 0 mới trúng.','Muốn chơi lâu thì đặt Đỏ, Đen. Muốn ăn lớn thì đặt một số.']},
 bj:{tom:'Rút bài sao cho gần 21 điểm hơn nhà cái, nhưng không được quá 21.',
  buoc:['Chọn chip, bấm <b>Chia bài</b>. Bạn có 2 lá, nhà cái có 2 lá nhưng một lá úp.','Cộng điểm: lá số tính đúng số, J, Q, K tính 10, A tính 11 (quá 21 thì tự thành 1).','<b>Rút thêm</b> để lấy một lá. Quá 21 là thua ngay.','<b>Dừng</b> khi thấy đủ. Nhà cái lật bài và phải rút tới khi có ít nhất 17.','<b>Gấp đôi</b>: cược thêm một phần bằng lúc đầu, nhận đúng một lá rồi dừng.'],
  vd:'Bạn có 10 và 6 là 16. Rút được lá 4 thành 20, dừng. Nhà cái có 19: bạn thắng.',
  tra:[['Blackjack: A và một lá 10 ngay từ đầu','×2,5',[0,24]],['Gần 21 hơn, hoặc nhà cái quá 21','×2'],['Bằng điểm','×1'],['Quá 21, hoặc thua điểm','Mất cược']],
  meo:['Có 11 điểm trở xuống thì cứ rút, không thể quá 21.','Có 17 trở lên thì nên dừng.','Có 12 tới 16: nhà cái đang hiện lá 2 tới 6 thì dừng, hiện lá 7 trở lên thì rút.','Có 10 hoặc 11 điểm là lúc đẹp để Gấp đôi.']},
 bac:{tom:'Đoán xem Người chơi hay Nhà cái có điểm gần 9 hơn. Bạn không phải rút bài.',
  buoc:['Chọn chip, chạm vào <b>Người chơi</b>, <b>Nhà cái</b> hoặc <b>Hoà</b>. Đây chỉ là tên hai bên, bạn đặt bên nào cũng được.','Bấm <b>Mở bài</b>. Mỗi bên nhận 2 lá, có khi thêm lá thứ ba, game tự chia theo luật.','Cộng điểm: A tính 1, lá 10, J, Q, K tính 0. Chỉ lấy chữ số cuối.','Bên nào gần 9 hơn là thắng.'],
  vd:'Lá 7 và lá 8 cộng lại 15, chỉ lấy số cuối nên là 5 điểm. Bên kia có 6 điểm thì bên kia thắng.',
  tra:[['Người chơi thắng','×2'],['Nhà cái thắng','×1,95'],['Hoà','×9'],['Ra hoà mà đặt hai bên kia','×1']],
  meo:['Đặt Nhà cái có lợi nhất, vì bên đó thắng nhiều hơn một chút.','Hoà được nhiều nhưng hiếm, khoảng 10 ván mới có 1.']}};
