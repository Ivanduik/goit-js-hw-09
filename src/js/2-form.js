const STORAGE_KEY = 'feedback-form-state';
const form = document.querySelector('.feedback-form');
let formState = { email: '', message: '' };

const savedState = localStorage.getItem(STORAGE_KEY);

if (savedState) {
  try {
    const data = JSON.parse(savedState);
    formState.email = data?.email ?? '';
    formState.message = data?.message ?? '';
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.elements.email.value = formState.email;
form.elements.message.value = formState.message;

form.addEventListener('input', event => {
  const { name, value } = event.target;

  if (name !== 'email' && name !== 'message') {
    return;
  }

  formState[name] = value.trim();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(formState));
});

form.addEventListener('submit', event => {
  event.preventDefault();

  if (!formState.email || !formState.message) {
    alert('Fill please all fields');
    return;
  }

  console.log(formState);
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  formState = { email: '', message: '' };
});
