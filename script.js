const tabs = document.querySelectorAll(".tab-list li")
const content = document.querySelectorAll(".content-item")

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(tab => tab.classList.remove("active"));
        tab.classList.add("active");
        
        content.forEach(item => item.classList.add("hidden"));

        const targetId = tab.getAttribute("data-tab");
        const targetContent = document.getElementById(targetId);
        targetContent.classList.remove("hidden");
    })
})