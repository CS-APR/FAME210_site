async function laodHTML(id, page) {
    const pageContent = await fetch(page);
    const data = await pageContent.text();
    document.getElementById(id).innerHTML = data;
}

async function loadPage() {
    document.body.style.opacity = 0;
    
    await laodHTML("headerContainer", "header.html");
    await laodHTML("footerContainer", "footer.html");

    document.body.style.opacity = 1; // fade in the body after loading the header and footer
}