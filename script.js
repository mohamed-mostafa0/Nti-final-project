
document.addEventListener('DOMContentLoaded', function () {

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function (e) {
      e.preventDefault();

      document.querySelectorAll('.tab').forEach(t =>
        t.classList.remove('active')
      );


      document.querySelectorAll('.tab-panel').forEach(panel =>
        panel.classList.remove('active-tab')
      );


      this.classList.add('active');

      const target = this.getAttribute('data-tab');
      document.getElementById(target).classList.add('active-tab');
    });
  });

});




