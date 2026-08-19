// SafeX Week 2 Client Intake Form

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mppaonjg';

const form = document.getElementById('intakeForm');
const steps = document.querySelectorAll('.form-step');
const stepItems = document.querySelectorAll('.steps li');

const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backBtn');
const submitBtn = document.getElementById('submitBtn');

const progressBar = document.getElementById('progressBar');
const stepLabel = document.getElementById('stepLabel');
const stepPercent = document.getElementById('stepPercent');

const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');
const progressWrap = document.querySelector('.progress-wrap');
const website = document.getElementById('website');

let currentStep = 1;

const fields = {
  fullName: {
    node: document.getElementById('fullName'),
    error: document.getElementById('nameError'),
    validate(value) {
      return value.trim().length >= 3;
    },
    message: 'Full name is required (min 3 chars).'
  },

  email: {
    node: document.getElementById('email'),
    error: document.getElementById('emailError'),
    validate(value) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
    },
    message: 'Please enter a valid email address.'
  },

  service: {
    node: document.getElementById('service'),
    error: document.getElementById('serviceError'),
    validate(value) {
      return value !== '';
    },
    message: 'Please select a service from the list.'
  },

  message: {
    node: document.getElementById('message'),
    error: document.getElementById('messageError'),
    validate(value) {
      return value.trim().length >= 15;
    },
    message: 'Message must be at least 15 characters long.'
  }
};

const stepFields = [
  null,
  ['fullName', 'email'],
  ['service'],
  ['message']
];

function setValidation(field, valid) {
  const group = field.node.parentElement;

  group.classList.toggle('invalid-field', !valid);

  if (valid) {
    field.node.removeAttribute('aria-invalid');
    field.error.textContent = '';
  } else {
    field.node.setAttribute('aria-invalid', 'true');
    field.error.textContent = field.message;
  }

  return valid;
}

function validateStep(stepNumber) {
  let firstInvalid = null;
  let valid = true;

  for (const key of stepFields[stepNumber]) {
    const field = fields[key];
    const isValid = setValidation(
      field,
      field.validate(field.node.value)
    );

    if (!isValid) {
      valid = false;
      firstInvalid ??= field.node;
    }
  }

  if (firstInvalid) {
    firstInvalid.focus();
  }

  return valid;
}

function updateProgress() {
  const totalSteps = steps.length;
  const percent = Math.round((currentStep / totalSteps) * 100);

  stepLabel.textContent = `Step ${currentStep} of ${totalSteps}`;
  stepPercent.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;

  for (let i = 0; i < stepItems.length; i++) {
    const stepNumber = i + 1;

    stepItems[i].classList.toggle(
      'active',
      stepNumber <= currentStep
    );

    stepItems[i].classList.toggle(
      'current',
      stepNumber === currentStep
    );
  }

  backBtn.hidden = currentStep === 1;
  nextBtn.hidden = currentStep === totalSteps;
  submitBtn.hidden = currentStep !== totalSteps;
}

function showStep(stepNumber) {
  if (stepNumber < 1 || stepNumber > steps.length) return;

  const previousStep = currentStep;
  currentStep = stepNumber;

  if (previousStep !== currentStep) {
    const oldStep = steps[previousStep - 1];
    const newStep = steps[currentStep - 1];

    oldStep.hidden = true;
    oldStep.classList.remove('active');

    newStep.hidden = false;
    newStep.classList.add('active');
  }

  updateProgress();
}

nextBtn.addEventListener('click', () => {
  if (validateStep(currentStep)) {
    showStep(currentStep + 1);
  }
});

backBtn.addEventListener('click', () => {
  showStep(currentStep - 1);
});

// Validate only when the user interacts with a field.
for (const field of Object.values(fields)) {
  field.node.addEventListener('blur', () => {
    setValidation(
      field,
      field.validate(field.node.value)
    );
  });

  field.node.addEventListener('change', () => {
    setValidation(
      field,
      field.validate(field.node.value)
    );
  });
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  errorMessage.hidden = true;

  if (!validateStep(3)) return;

  // Honeypot protection
  if (website.value.trim() !== '') return;

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: new FormData(form),
      headers: {
        Accept: 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    form.hidden = true;
    progressWrap.hidden = true;
    successMessage.hidden = false;

  } catch (error) {
    errorMessage.textContent =
      'We could not submit your form right now. Please check your connection and try again.';

    errorMessage.hidden = false;

  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Request';
  }
});

// Initial state
updateProgress();