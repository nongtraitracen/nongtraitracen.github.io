// Bố cục thành phố, lần 2 (26/12/2026). Thế giới 3200 x 2200, y tăng là gần người xem.
// Thử: node kiem-bo-cuc.mjs. Vì sao xếp thế này: bo-cuc.md
export const BC={
  w:3200,h:2200,
  tam:{x:1600,y:1120},
  be:{rx:185,ry:100},     // bệ giữa, đài phun nước
  vong:{rx:316,ry:171},   // đường tim các bé đi vòng
  vongRong:50,            // bề rộng dải các bé theo chiều ngang (dọc nhân 0,54)
  loi:{rx:540,ry:292},    // mép ngoài lối đi tròn của nhân vật
  // phố vòng ngoài: rx, ry là đường tim; w là bề rộng theo chiều ngang, chiều dọc hẹp lại theo phối cảnh.
  // Vẽ: tô bầu dục `ngoai` rồi khoét `trong`, đừng kẻ nét dày đều.
  pho:{rx:1200,ry:650,w:200,trong:{rx:1100,ry:596},ngoai:{rx:1300,ry:704}},
  dao:{rx:1450,ry:783},   // mép ngoài cả thành phố
  vao:{x:1745,y:1350},    // nhân vật đứng lúc mới vào, vừa xuống xe

  // w,h: cỡ của hình do người vẽ map lo (hinh:null)
  nha:[
    {id:'mall',x:1600,y:790,k:1.3,hinh:'mall',ten:'TTTM',mo:true, be:{x:1600,y:772,rx:124,ry:44},cua:{x:1600,y:812}},
    {id:'quan',x:1050,y:905,k:1.2,hinh:'quan',ten:'Quán Tracen',mo:true, be:{x:1050,y:888,rx:176,ry:52},cua:{x:1135,y:928}},
    {id:'cho', x:2170,y:905,k:1.1,hinh:'cho', ten:'Chợ',mo:true, be:{x:2170,y:890,rx:200,ry:52},cua:{x:2080,y:928}},
    {id:'thap',x:1390,y:810,k:1.1,hinh:'thap',ten:'Tháp đồng hồ',mo:false,be:{x:1390,y:808,rx:50,ry:26},cua:{x:1390,y:830}},
    {id:'sap', x:1230,y:1510,k:1,w:160,h:150,hinh:null,ten:'Sạp nông sản',mo:true,be:{x:1245,y:1497,rx:150,ry:44},cua:{x:1350,y:1495}},
    {id:'xe',  x:1760,y:1625,k:1,w:170,h:140,hinh:null,ten:'Xe nước mát',mo:true,be:{x:1745,y:1612,rx:130,ry:40},cua:{x:1645,y:1610}},
    // bến: nhà chờ thấp ở (x,y); xe bay đậu ở dau (giữa đáy xe, cỡ 260x170), ngay bên phải nhà chờ
    {id:'ben', x:2005,y:1490,k:1,w:170,h:150,hinh:null,ten:'Bến xe bay',mo:true,be:{x:2110,y:1480,rx:262,ry:60},cua:{x:1885,y:1478},dau:{x:2222,y:1490}},
    // lô sắp mở: hai lô trong phố, sáu lô dọc phía trên phố vòng, xếp lệch chứ không đều
    {id:'lo1',x:720, y:1072,k:1.1,nha:'banh',ten:'Tiệm bánh',mo:true,be:{x:720, y:1062,rx:92,ry:32},cua:{x:720, y:1095}},
    {id:'lo2',x:2480,y:1072,k:1.1,nha:'buu',ten:'Bưu điện',mo:true,be:{x:2480,y:1062,rx:92,ry:32},cua:{x:2480,y:1095}},
    {id:'lo3',x:610, y:616,k:1.1,nha:'sach',ten:'Hiệu sách',mo:true,be:{x:610, y:612,rx:84,ry:28},cua:{x:610, y:640}},
    {id:'lo4',x:1000,y:472,k:1.1,nha:'ao',ten:'Thời trang',mo:true,be:{x:1000,y:466,rx:88,ry:28},cua:{x:1000,y:496}},
    {id:'lo5',x:1330,y:418,k:1.1,nha:'phim',ten:'Rạp phim',mo:true,be:{x:1330,y:411,rx:88,ry:28},cua:{x:1330,y:442}},
    {id:'casino',x:1567,y:414,k:1.05,nha:'casino',ten:'Casino',mo:true,be:{x:1567,y:408,rx:88,ry:28},cua:{x:1567,y:438}}, // chỉ mở ban đêm
    {id:'lo6',x:1810,y:412,k:1.1,nha:'choi',ten:'Đồ chơi',mo:true,be:{x:1810,y:405,rx:88,ry:28},cua:{x:1810,y:436}},
    {id:'lo7',x:2130,y:450,k:1.1,nha:'tra',ten:'Quán trà',mo:true,be:{x:2130,y:444,rx:88,ry:28},cua:{x:2130,y:474}},
    {id:'lo8',x:2620,y:640,k:1.1,nha:'hoa',ten:'Tiệm hoa',mo:true,be:{x:2620,y:636,rx:84,ry:28},cua:{x:2620,y:664}},
  ],

  // chỗ chơi thấp
  cho:[
    {id:'ho',  x:850, y:1368,rx:198,ry:104},   // hồ nhỏ, không đi vào được
    {id:'san', x:2455,y:1332,rx:166,ry:98},   // sân chơi
    {id:'vuon',x:1335,y:1622,rx:172,ry:66},   // vườn hoa
  ],

  // loai 'chinh': nối vòng trong với phố vòng; 'phu': lối tới cửa, tới chỗ chơi
  cau:[
    {id:'trai', loai:'chinh',x1:1090,y1:1150,x2:405,y2:1150,w:140},
    {id:'phai', loai:'chinh',x1:2110,y1:1150,x2:2795,y2:1150,w:140},
    {id:'duoi', loai:'chinh',x1:1600,y1:1370,x2:1600,y2:1770,w:150},
    {id:'trenT',loai:'chinh',x1:1278,y1:950,x2:1278,y2:496,w:130},
    {id:'trenP',loai:'chinh',x1:1850,y1:920,x2:1850,y2:484,w:130},
    {id:'mall',loai:'phu',x1:1600,y1:810,x2:1600,y2:880,w:130},
    {id:'quan',loai:'phu',x1:1135,y1:922,x2:1225,y2:1000,w:130},
    {id:'cho', loai:'phu',x1:2080,y1:922,x2:1980,y2:1000,w:130},
    {id:'thap',loai:'phu',x1:1390,y1:826,x2:1405,y2:905,w:60},
    {id:'sap', loai:'phu',x1:1350,y1:1490,x2:1410,y2:1345,w:130},
    {id:'ben', loai:'phu',x1:1885,y1:1475,x2:1810,y2:1340,w:130},
    {id:'ben2',loai:'phu',x1:2110,y1:1520,x2:2110,y2:1705,w:130},
    {id:'ho',  loai:'phu',x1:850,y1:1200,x2:850,y2:1272,w:130},
    {id:'san', loai:'phu',x1:2455,y1:1200,x2:2455,y2:1250,w:130},
    {id:'vuon',loai:'phu',x1:1560,y1:1622,x2:1490,y2:1622,w:70},
    {id:'lo1',loai:'phu',x1:720,y1:1090,x2:720,y2:1140,w:90},
    {id:'lo2',loai:'phu',x1:2480,y1:1090,x2:2480,y2:1140,w:90},
    {id:'lo3',loai:'phu',x1:610,y1:636,x2:625,y2:735,w:90},
    {id:'lo4',loai:'phu',x1:1000,y1:492,x2:1000,y2:557,w:90},
    {id:'lo5',loai:'phu',x1:1330,y1:438,x2:1330,y2:486,w:90},
    {id:'casino',loai:'phu',x1:1567,y1:434,x2:1567,y2:482,w:90},
    {id:'lo6',loai:'phu',x1:1810,y1:432,x2:1810,y2:480,w:90},
    {id:'lo7',loai:'phu',x1:2130,y1:470,x2:2130,y2:537,w:90},
    {id:'lo8',loai:'phu',x1:2620,y1:660,x2:2600,y2:755,w:90},
  ],

  vat:[
    {hinh:'city10',x:1600,y:1138,k:1.3},                     // đài phun nước giữa
    {hinh:'city5',x:1745,y:800,k:1},{hinh:'city5',x:2575,y:1000,k:1},
    {hinh:'cay0',x:835,y:880,k:1},{hinh:'cay2',x:800,y:965,k:1},
    {hinh:'cay1',x:2415,y:885,k:1},{hinh:'cay0',x:2412,y:975,k:1},
    // phía trên phố vòng, xen giữa các lô
    {hinh:'cay1',x:830,y:528,k:1},{hinh:'cay2',x:1165,y:436,k:1},
    {hinh:'cay2',x:2310,y:505,k:1},{hinh:'city5',x:2420,y:560,k:1.2},
    {hinh:'cay0',x:455,y:765,k:1},{hinh:'cay1',x:2755,y:775,k:1},
    // hai mép đảo
    {hinh:'cay2',x:240,y:1000,k:1},{hinh:'cay0',x:240,y:1240,k:1},{hinh:'cay1',x:285,y:1400,k:1},
    {hinh:'cay0',x:2955,y:1030,k:1},{hinh:'cay2',x:2960,y:1260,k:1},{hinh:'city5',x:2890,y:1410,k:1.2},
    {hinh:'city5',x:430,y:1560,k:1},{hinh:'city5',x:2770,y:1560,k:1},
    // nửa dưới, trong phố
    {hinh:'cay1',x:600,y:1335,k:1},{hinh:'city5',x:950,y:1555,k:1.2},{hinh:'cay2',x:1060,y:1585,k:1},
    {hinh:'den',x:890,y:1070,k:1},{hinh:'den',x:1015,y:1070,k:1},{hinh:'den',x:2185,y:1070,k:1},{hinh:'den',x:2310,y:1070,k:1},
    {hinh:'den',x:1495,y:1520,k:1},
    {hinh:'den',x:1970,y:430,k:1},{hinh:'den',x:740,y:580,k:1},{hinh:'den',x:2505,y:592,k:1},
    {hinh:'city8',x:700,y:1500,k:1},{hinh:'city8',x:1050,y:1290,k:1},{hinh:'city8',x:2560,y:1470,k:1},
    {hinh:'city8',x:1060,y:1655,k:1},{hinh:'city8',x:1400,y:1868,k:1},{hinh:'city8',x:1800,y:1868,k:1},{hinh:'city8',x:1000,y:1800,k:1},{hinh:'city8',x:2200,y:1800,k:1},
  ],

  // Khung lúc mới vào, đúng tỉ lệ màn hình; sau đó máy quay lướt theo nhân vật, giữ nguyên w,h.
  nhin:{
    may:{x:950,y:660,w:1400,h:875},       // 1280x800
    doc:{x:1415,y:320,w:700,h:1515},      // 390x844
    ngang:{x:850,y:730,w:1700,h:786},     // 844x390
  },
};

// Vùng đi được. Vòng {x,y,rx,ry,w}: đứng được khi |hypot(dx/rx,dy/ry)-1| <= w/2/rx. Không có w: cả bầu dục.
// Đoạn {x1,y1,x2,y2,w}: cách đoạn thẳng không quá w/2.
BC.di=[
  {id:'loi',x:1600,y:1120,rx:362.5,ry:196,w:355},
  {id:'pho',x:1600,y:1120,rx:BC.pho.rx,ry:BC.pho.ry,w:BC.pho.w},
  ...BC.cau.map(({id,x1,y1,x2,y2,w})=>({id,x1,y1,x2,y2,w})),
  {id:'ben',x1:1880,y1:1515,x2:2330,y2:1515,w:40},
  ...BC.cho.filter(c=>c.id!=='ho').map(({id,x,y,rx,ry})=>({id,x,y,rx,ry})),
];
// Chân vật, không bước vào (chữ nhật)
{
  const RONG={quan:250,cho:330,mall:150,thap:60,t1:120,t2:120,city8:69,city10:185};
  BC.chan=[...BC.nha,...BC.vat].map(o=>{
    const h=o.hinh||'',nho=/^(cay|city5|den)/.test(h),r=nho?18:(RONG[h]*o.k||o.w)*.94;
    const d=nho?10:h==='city10'?80:h==='city8'?12:30,s=h==='city10'?41:0;
    return {id:o.id||h,x1:o.x-r/2,x2:o.x+r/2,y1:o.y+s-d,y2:o.y+s};
  });
}
