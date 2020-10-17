 let open = true;
document.getElementById("btn").addEventListener("click", function() {
    let width = window.innerWidth;
    let height = window.innerHeight;

    if (open) {
        // 開く
        let r = Math.sqrt(Math.pow(width, 2) + Math.pow(height, 2));
        menu.style.clipPath = "circle(" + parseInt(r + 1) + "px at top calc(1vw + 6vmin + 5px) left calc(2vw + 6vmin + 5px))";

        btn.children[0].style.width = 8 * Math.sqrt(2) + "vmin";
        btn.children[0].style.height = "1.25vmin";
        btn.children[1].style.width = "0";
        btn.children[2].style.width = 8 * Math.sqrt(2) + "vmin";
        btn.children[2].style.height = "1.25vmin";
        btn.children[0].style.transform = "translate(-" + (4 * Math.sqrt(2) - 4) + "vmin, 3vmin) rotate(45deg)";
        btn.children[1].style.transform = "translate(calc(" + 4 * Math.sqrt(2) + "vmin - 20px), 0)";
        btn.children[2].style.transform = "translate(-" + (4 * Math.sqrt(2) - 4) + "vmin, -3vmin) rotate(-45deg)";
        open = false;
    } else {
        // 閉じる
        menu.style.clipPath = "circle(0 at top calc(1vw + 6vmin + 5px) left calc(2vw + 6vmin + 5px))";

        btn.children[0].style.width = "8vmin";
        btn.children[1].style.width = "8vmin";
        btn.children[2].style.width = "8vmin";
        btn.children[0].style.height = "1vmin";
        btn.children[2].style.height = "1vmin";
        btn.children[0].style.transform = "";
        btn.children[1].style.transform = "";
        btn.children[2].style.transform = "";
        open = true;
    }
});