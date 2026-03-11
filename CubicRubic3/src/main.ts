import './style.css';

document?.addEventListener("submit", (event) => {
    event.preventDefault();
    //skibidi
    const a = Number((document.getElementById("a") as HTMLInputElement).value);
    const b = Number((document.getElementById("b") as HTMLInputElement).value);
    const c = Number((document.getElementById("c") as HTMLInputElement).value);
    const d = Number((document.getElementById("d") as HTMLInputElement).value);
    const p = (3 * a * c - Math.pow(b, 2)) / (3 * Math.pow(a, 2));
    const q = ((27 * Math.pow(a, 2) * d - 9 * a * b * c + 2 * Math.pow(b, 3))) / (27 * Math.pow(a, 3));
    const discriminant = Math.pow(q / 2, 2) + Math.pow(p / 3, 3);

    if (discriminant < 0) {
        const angle = (1 / 3) * Math.acos(-q / (2 * (Math.sqrt(-Math.pow(p / 3, 3)))));
        const root1 = (2 * (Math.sqrt(-p / 3)) * Math.cos(angle)) - (b / (3 * a));
        const root2 = (2 * (Math.sqrt(-p / 3)) * Math.cos(angle + (2 * Math.PI) / 3)) - (b / (3 * a));
        const root3 = (2 * (Math.sqrt(-p / 3)) * Math.cos(angle + (4 * Math.PI) / 3)) - (b / (3 * a));
        (document.getElementById("root1") as HTMLElement).innerText = `${root1.toFixed(3)},0`;
        (document.getElementById("root2") as HTMLElement).innerText = `${root2.toFixed(3)},0`;
        (document.getElementById("root3") as HTMLElement).innerText = `${root3.toFixed(3)},0`;
        (document.getElementById("p") as HTMLElement).innerText = `${p}`;
        (document.getElementById("q") as HTMLElement).innerText = `${q}`;
        (document.getElementById("discriminant") as HTMLElement).innerText = discriminant.toFixed(5);
    } else if (discriminant > 0) {
        const u = Math.cbrt((-q / 2) + Math.sqrt(discriminant));
        const v = Math.cbrt((-q / 2) - Math.sqrt(discriminant));
        const root1 = u + v - (b / (3 * a))
        const root2 = "Complex Number";
        const root3 = "Complex Number";
        (document.getElementById("root1") as HTMLElement).innerText = `${root1.toFixed(3)},0`;
        (document.getElementById("root2") as HTMLElement).innerText = `${root2}`;
        (document.getElementById("root3") as HTMLElement).innerText = `${root3}`;
        (document.getElementById("p") as HTMLElement).innerText = `${p}`;
        (document.getElementById("q") as HTMLElement).innerText = `${q}`;
        (document.getElementById("discriminant") as HTMLElement).innerText = discriminant.toFixed(5);
    } else {
        const r1 = Math.cbrt(-q / 2);
        const shift = b / (3 * a);
        const root1 = 2 * r1 - shift;
        const root2 = -r1 - shift;
        const root3 = -r1 - shift;
        (document.getElementById("root1") as HTMLElement).innerText = `${root1.toFixed(3)},0`;
        (document.getElementById("root2") as HTMLElement).innerText = `${root2.toFixed(3)},0`;
        (document.getElementById("root3") as HTMLElement).innerText = `${root3.toFixed(3)},0`;
        (document.getElementById("p") as HTMLElement).innerText = `${p}`;
        (document.getElementById("q") as HTMLElement).innerText = `${q}`;
        (document.getElementById("discriminant") as HTMLElement).innerText = discriminant.toFixed(5);
    }

    graphCubic(a, b, c, d);
});
//67===================== AXIS POLES ====================67//

const canvas = document.getElementById("graph") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

const scaleX = 20;
const scaleY = 20;
function Axis() {

    ctx.beginPath();

    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);

    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);

    ctx.strokeStyle = "black";
    ctx.lineWidth = 2;
    ctx.stroke();
}

Axis();


// ====================== GRAPH CANVAS ======================//

function graphCubic(a: number, b: number, c: number, d: number) {

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    Axis();

    ctx.beginPath();
    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;

    for (let px = 0; px <= canvas.width; px++) {

        const x = (px - canvas.width / 2) / scaleX;

        const y = a * x * x * x + b * x * x + c * x + d;

        const canvasY = canvas.height / 2 - y * scaleY;

        if (px === 0) ctx.moveTo(px, canvasY);
        else ctx.lineTo(px, canvasY);
    }

    ctx.stroke();
}