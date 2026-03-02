// Telegram WebApp ni olish
const tg = window.Telegram.WebApp;

// Tayyor ekanligini bildirish va to‘liq ekran qilish
tg.ready();
tg.expand();

// Foydalanuvchi ma’lumotlarini chiqarish
const user = tg.initDataUnsafe?.user;
if (user) {
    document.getElementById('user').textContent = 
        `${user.first_name} ${user.last_name || ''} (@${user.username || ''})`;
} else {
    document.getElementById('user').textContent = 'Anonim (test rejimi)';
}

document.getElementById('platform').textContent = tg.platform || 'unknown';

// Tema ranglarini avtomatik moslashtirish
function applyTheme() {
    document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color);
    document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color);
    document.documentElement.style.setProperty('--tg-theme-button-color', tg.themeParams.button_color);
    document.documentElement.style.setProperty('--tg-theme-button-text-color', tg.themeParams.button_text_color);
}
applyTheme();

// Main Button sozlash
tg.MainButton.setText('Buyurtma berish');
tg.MainButton.show();

tg.MainButton.onClick(() => {
    tg.showAlert('Rahmat! Buyurtmangiz qabul qilindi 🎉');
});

// Tugmalar
document.getElementById('alert-btn').addEventListener('click', () => {
    tg.showPopup({
        title: 'Test',
        message: 'Bu Telegram Mini Appdan chiqqan popup!',
        buttons: [{ id: 'ok', type: 'ok' }]
    });
});

document.getElementById('main-btn').addEventListener('click', () => {
    tg.MainButton.showProgress();
    setTimeout(() => {
        tg.MainButton.hideProgress();
        tg.showAlert('Main Button ishlayapti!');
    }, 1500);
});

// Yopishni tasdiqlash (foydalanuvchi tasodifan yopmasin)
tg.enableClosingConfirmation();

console.log('✅ Telegram Mini App ishga tushdi! Versiya:', tg.version);