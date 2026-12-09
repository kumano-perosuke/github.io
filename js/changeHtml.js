export default function changeHtml (elementId, html) {
    const target = document.getElementById(elementId);
    if (target) {
        target.innerHTML = html;
    }
}