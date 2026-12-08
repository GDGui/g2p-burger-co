import { openPersonalize } from "../js/personalize-ui.js";
const failures = []; let passed = 0;
function check(name, condition) { if (condition) passed++; else failures.push(name); }
function closeWith(dialog, action) { return new Promise((resolve, reject) => { const timer = setTimeout(() => reject(new Error('Timeout ao fechar diálogo')), 3000); dialog.addEventListener('close', () => { clearTimeout(timer); resolve(); }, { once: true }); action(); }); }
const source = document.querySelector("#source"); source.focus();
try {
openPersonalize("classique", source);
let dialog = document.querySelector(".personalize-dialog[open]");
check("abertura e foco", dialog.open && dialog.contains(document.activeElement));
const ingredient = dialog.querySelector('.personalize-choice input'); ingredient.focus(); ingredient.click();
check("ingrediente e foco preservado", document.activeElement === ingredient && !ingredient.checked && ingredient.closest("label").textContent.includes("Retirado"));
const plus = dialog.querySelector('[aria-label="Aumentar Bacon"]'); plus.focus(); plus.click();
check("adicional e subtotal", document.activeElement === plus && dialog.querySelector('footer strong').textContent.includes('43,00'));
for (let i = 0; i < 3; i++) plus.click();
check("limite e foco ao desabilitar", plus.disabled && dialog.contains(document.activeElement));
const restore = dialog.querySelector('.personalize-restore'); restore.focus(); restore.click();
let confirm = document.querySelector('.g2p-confirm[open]');
check("confirmação aberta", confirm?.open && confirm.contains(document.activeElement));
await closeWith(confirm, () => confirm.querySelector('button').click()); await Promise.resolve();
check("cancelar e retornar foco", document.activeElement === restore && !document.querySelector('.g2p-confirm'));
restore.click(); confirm = document.querySelector('.g2p-confirm[open]'); await closeWith(confirm, () => confirm.querySelector('.g2p-confirm-primary').click()); await Promise.resolve();
check("restaurar", dialog.querySelector('footer strong').textContent.includes('38,00') && dialog.querySelector('.personalize-choice input').checked && dialog.querySelector('.personalize-restore').disabled);
await closeWith(dialog, () => dialog.close());
check("retorno ao acionador", document.activeElement === source && !document.querySelector('.personalize-dialog[open]'));
openPersonalize('combo-classique', source); dialog = document.querySelector('.personalize-dialog[open]'); const select = dialog.querySelector('select'); select.value = 'Sprite'; select.dispatchEvent(new Event('change')); check('variante', !dialog.querySelector('.personalize-restore').disabled); await closeWith(dialog, () => dialog.close());
openPersonalize('golden-fresh', source); dialog = document.querySelector('.personalize-dialog[open]'); const preference = [...dialog.querySelectorAll('.personalize-choice input')].at(-1); preference.click(); check('preferência', preference.checked && !dialog.querySelector('.personalize-restore').disabled); check('sem overflow do painel', dialog.scrollWidth <= dialog.clientWidth); await closeWith(dialog, () => dialog.close());
} catch (error) { failures.push(`Execução interrompida: ${error.message}`); }
document.querySelector('#result').textContent = JSON.stringify({ passed, failures });
