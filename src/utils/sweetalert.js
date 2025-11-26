export const showSuccess = (message) => {
  Swal.fire({
    icon: 'success',
    title: 'Berhasil!',
    text: message,
  });
};

export const showError = (message) => {
  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    text: message,
  });
};

export const showConfirm = async (message) => {
  return await Swal.fire({
    title: 'Konfirmasi',
    text: message,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Ya',
    cancelButtonText: 'Batal',
  });
};
