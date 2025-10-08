import Swal from 'sweetalert2';

export const addAlert = (title: string, text: string, action: () => void) => {
  Swal.fire({
    title,
    text,
    background: 'black',
    color: 'white',
    icon: 'success',
    draggable: true,
  }).then(result => {
    if (result.isConfirmed) {
      action();
    }
  });
};
