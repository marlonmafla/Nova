import Swal from 'sweetalert2';

export const errorAlert = (title: string, text: string, action: () => void) => {
  Swal.fire({
    icon: 'error',
    title,
    text,
    background: 'black',
    color: 'white',
  }).then(result => {
    if (result.isConfirmed) {
      action();
    }
  });
};
