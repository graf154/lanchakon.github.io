// รอให้หน้าเว็บโหลดโครงสร้าง HTML เสร็จสมบูรณ์ก่อนเริ่มทำงาน
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ดึงข้อมูลจากช่องค้นหาและตัวการ์ดโปรเจกต์ทั้งหมด
    const searchInput = document.getElementById('search-project');
    const projectCards = document.querySelectorAll('.project-card');

    // 2. ตรวจจับการพิมพ์ในช่องค้นหา
    searchInput.addEventListener('input', (e) => {
        // แปลงข้อความที่พิมพ์เป็นตัวพิมพ์เล็ก เพื่อให้ค้นหาได้ง่ายขึ้น (ไม่แยกพิมพ์เล็ก-ใหญ่)
        const searchText = e.target.value.toLowerCase().trim();

        projectCards.forEach(card => {
            // ดึงข้อความชื่อโปรเจกต์ รายละเอียด และแท็ก
            const title = card.querySelector('.project-title').textContent.toLowerCase();
            const desc = card.querySelector('.project-desc').textContent.toLowerCase();
            const tags = card.querySelector('.tags').textContent.toLowerCase();

            // ตรวจสอบว่ามีคำที่ค้นหาอยู่ในส่วนใดส่วนหนึ่งของการ์ดหรือไม่
            if (title.includes(searchText) || desc.includes(searchText) || tags.includes(searchText)) {
                // ถ้าเจอ ให้แสดงการ์ดตามปกติ
                card.style.display = 'flex';
            } else {
                // ถ้าไม่เจอ ให้ซ่อนการ์ดนั้นไว้
                card.style.style.display = 'none';
            }
        });
    });
});
