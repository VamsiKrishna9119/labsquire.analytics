export const checkAllowedValidText = (value: any) => {
  const inputValue = value;
  const regex = /\w+/;
  if (regex.test(inputValue)) {
    return true;
  }
};
export const numberAllowedTextField = (event: any) => {
  const value = event.target.value.replace(/\D/g, '');
  event.target.value = value.slice(0, 10);
};

export const numberAllowedTextFieldValue = (event: any) => {
  let value = event.target.value;
  value = value.replace(/^\s+/, '');
  event.target.value = value;
};


