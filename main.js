const $btn = document.getElementById('btn-kick');
const $btnU = document.getElementById('btn-ultimate');

const character = {
    name: 'Pikachu',
    defaultHP: 100,
    damageHP: 100,
    defaultEnergy: 10,
    energy: 0,
    elHP: document.getElementById('health-character'),
    elProgressbar: document.getElementById('progressbar-character'),
    elEnergy: document.getElementById('energy-character'),
}

const enemy = {
    name: "Charmander",
    defaultHP: 100,
    damageHP: 100,
    elHP: document.getElementById('health-enemy'),
    elProgressbar: document.getElementById('progressbar-enemy'),
}

$btn.addEventListener('click', function() {
    changeHP.call(character, random(20));
    changeEnergy.call(character, random(4));
    changeHP.call(enemy, random(20));
});

$btnU.addEventListener('click', function() {
    changeHP.call(enemy, random(40) + 20);
    character.energy = 0;
    renderEnergy.call(character);
    $btnU.disabled = true;
});

function init() {
    console.log('Start Game!');
    renderHP.call(character);
    renderEnergy.call(character);
    renderHP.call(character);
    $btnU.disabled = true;
}

function renderHP() {
    renderHPLife.call(this);
    renderProgressbarHP.call(this);
}

function renderHPLife() {
    this.elHP.innerText = this.damageHP + ' / ' + this.defaultHP;
}

function renderProgressbarHP() {
    this.elProgressbar.style.width = this.damageHP + '%';
    if (this.damageHP > 65) {
        this.elProgressbar.style.background = 'light-green';
    } else if (this.damageHP > 35) {
        this.elProgressbar.style.background = 'yellow';
    } else {
        this.elProgressbar.style.background = 'red';
    }
}

function renderEnergy() {
    this.elEnergy.innerText = this.energy + ' / ' + this.defaultEnergy;
}

function changeHP(count) {
    if (this.damageHP < count) {
        this.damageHP = 0;
        alert('Бедный ' + this.name + ' проиграйл бой!');
        $btn.disabled = true;
        $btnU.disabled = true;
    } else {
        this.damageHP -= count;
    }

    renderHP.call(this);
}

function changeEnergy(count) {
    if (this.energy < this.defaultEnergy) {
        this.energy += count;
        if (this.energy >= this.defaultEnergy) {
            this.energy = this.defaultEnergy;
            $btnU.disabled = false;
        }
    }
    renderEnergy.call(this);
}

function random(num) {
    return Math.ceil(Math.random() * num);
}

init();