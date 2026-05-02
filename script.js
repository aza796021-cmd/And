function changeStyle(mode) {
    document.body.className = mode;
    document.cookie = "app_theme=" + mode + "; path=/; max-age=86400";
}

window.onload = function() {
    var rawCookies = document.cookie;
    if (rawCookies.indexOf("app_theme=theme-b") !== -1) {
        changeStyle('theme-b');
    } else {
        changeStyle('theme-a');
    }
};

document.getElementById('userForm').addEventListener('submit', function(e) {
    e.preventDefault();
    var val = document.getElementById('u_name').value;
    alert("Done! Thank you " + val);
    this.reset();
});