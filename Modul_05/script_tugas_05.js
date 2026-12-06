$(document).ready(function () {
  var $gambar = $('.gallery img');
  var $modal = $('#modal');
  var terakhir = null;

  $gambar.hide().fadeIn(1000);

  $gambar.attr('tabindex', 0);

  function buka($img) {
    terakhir = $img;
    $('#modal-img').attr({ src: $img.attr('src'), alt: $img.attr('alt') });
    $('#modal-teks').text($img.attr('alt'));
    $modal.fadeIn(200);
    $('#tutup').trigger('focus');
  }

  function tutup() {
    $modal.fadeOut(200);
    if (terakhir) terakhir.trigger('focus');
  }

  $gambar.on('click', function () {
    buka($(this));
  });

  $gambar.on('keydown', function (e) {
    if (e.key === 'Enter') buka($(this));
  });

  $('#tutup').on('click', tutup);

  $modal.on('click', function (e) {
    if (e.target === this) tutup();
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape' && $modal.is(':visible')) tutup();
  });
});
