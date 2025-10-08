import Swal from 'sweetalert2';

export const deleteAlert = (
  title: string,
  text: string,
  textadvert: string,
  confirmButtonText: string,
  titleSucces: string,
  action: () => void
) => {
  Swal.fire({
    title,
    text: textadvert,
    icon: 'warning',
    showCancelButton: true,
    background: 'Black',
    color: 'white',
    confirmButtonColor: '#3085d6',
    cancelButtonColor: '#d33',
    cancelButtonText: 'Cancelar',
    confirmButtonText,
  }).then(result => {
    if (result.isConfirmed) {
      action();
      Swal.fire({
        title: titleSucces,
        text,
        background: 'black',
        color: 'white',
        icon: 'success',
      });
    }
  });
};
