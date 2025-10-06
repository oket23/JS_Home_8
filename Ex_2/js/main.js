class Button {
    constructor(text, border, color, background) {
        this.background = background;
        this.border = border;
        this.color = color;
        this.text = text;
    }

    render() {
        const container = document.querySelector(`.container`);

        const btn = document.createElement("button");
        btn.classList.add("button")
        
        btn.innerText = this.text;
        btn.style.border = this.border;
        btn.style.color = this.color;
        btn.style.background = this.background;

        btn.addEventListener("click", () => {
            console.log(`Кнопка "${this.text}" натиснута. Колір кнопки - ${this.background}`);
        });

        container.appendChild(btn);

        this.element = btn;
    }
}

class RoundedButton extends Button {
    constructor(text, border, color, background, borderRadius) {
        super(text, border, color, background);
        this.borderRadius = borderRadius;
    }

    render() {
        super.render();
        this.element.style.borderRadius = this.borderRadius;
    }

    dropShadow() {
        this.element.addEventListener("mouseenter", () => {
            this.element.style.boxShadow = "3px 3px 10px rgba(0,0,0,0.3)";
        });
        this.element.addEventListener("mouseleave", () => {
            this.element.style.boxShadow = "none";
        });
    }
}

const btn1 = new Button("Звичайна 1", "2px solid black", "white", "green");
const btn2 = new Button("Звичайна 2", "1px solid blue", "black", "lightblue");
const btn3 = new Button("Звичайна 3", "2px dashed red", "white", "red");

btn1.render();
btn2.render();
btn3.render();

const rbtn1 = new RoundedButton("Округла 1", "2px solid purple", "white", "purple", "20px");
const rbtn2 = new RoundedButton("Округла 2", "2px solid orange", "black", "orange", "30px");
const rbtn3 = new RoundedButton("Округла 3", "2px solid teal", "white", "teal", "50px");

rbtn1.render();
rbtn1.dropShadow();

rbtn2.render();
rbtn2.dropShadow();

rbtn3.render();
rbtn3.dropShadow();