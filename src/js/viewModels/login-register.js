define(['knockout', 'ojs/ojrouter'], function(ko, Router) {
  function LoginRegisterViewModel() {
    var self = this;

    // Login observables
    self.loginData = {
      username: ko.observable(''),
      password: ko.observable('')
    };
    self.loginError = ko.observable('');

    // Register observables
    self.registerData = {
      username: ko.observable(''),
      email: ko.observable(''),
      password: ko.observable('')
    };
    self.registerError = ko.observable('');
    self.registerSuccess = ko.observable('');

    // Router instance
    self.router = Router.rootInstance;

    // Navigation functions
    self.showRegister = function() { self.router.go('register'); };
    self.showLogin = function() { self.router.go('login'); };

    // Register
    self.register = function() {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.find(u => u.username === self.registerData.username())) {
        self.registerError('Username already exists!');
        self.registerSuccess('');
        return;
      }
      users.push({
        username: self.registerData.username(),
        email: self.registerData.email(),
        password: self.registerData.password()
      });
      localStorage.setItem('users', JSON.stringify(users));
      self.registerSuccess('Registration successful! Login now.');
      self.registerError('');
      self.registerData.username('');
      self.registerData.email('');
      self.registerData.password('');
    };

    // Login
    self.login = function() {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(u => 
        u.username === self.loginData.username() && u.password === self.loginData.password()
      );
      if (user) {
        self.loginError('');
        self.router.go('dashboard'); // redirect after login
      } else {
        self.loginError('Invalid username or password');
      }
    };
  }

  return new LoginRegisterViewModel();
});
