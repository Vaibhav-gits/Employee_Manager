// app.js
(function(){
  var app = angular.module('empApp', ['ngRoute', 'ngAnimate']);

  // ROUTES
  app.config(['$routeProvider', function($routeProvider){
    $routeProvider
      .when('/', { templateUrl: 'templates/home.html' })
      .when('/add', { templateUrl: 'templates/employee-form.html', controller: 'FormCtrl' })
      .when('/list', { templateUrl: 'templates/employee-list.html', controller: 'ListCtrl' })
      .otherwise({ redirectTo: '/' });
  }]);

  // Service: Employee storage using localStorage
  app.service('EmployeeService', ['$window', function($window){
    var STORAGE_KEY = 'emp_app_v1';
    var employees = [];

    // load initial
    function load(){
      var raw = $window.localStorage.getItem(STORAGE_KEY);
      if(raw){
        try {
          employees = JSON.parse(raw);
        } catch(e) { employees = []; }
      } else {
        // Seed sample employees
        employees = [
          { id: uid(), name: "Amit Kumar", position: "Frontend Developer", department:"Development", salary:50000, joined:"2022-04-10" },
          { id: uid(), name: "Neha Sharma", position: "UI/UX Designer", department:"Design", salary:45000, joined:"2021-09-20" },
          { id: uid(), name: "Rahul Verma", position: "QA Engineer", department:"QA", salary:42000, joined:"2023-01-15" }
        ];
        persist();
      }
    }

    function persist(){
      $window.localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
    }

    function uid(){
      return 'e_' + Math.random().toString(36).slice(2,9);
    }

    load();

    // API
    this.list = function(){ return employees; };
    this.get = function(id){ return employees.find(e => e.id === id); };

    this.add = function(emp){
      emp.id = uid();
      employees.unshift(emp);
      persist();
    };

    this.update = function(emp){
      for(var i=0;i<employees.length;i++){
        if(employees[i].id === emp.id){
          employees[i] = emp;
          break;
        }
      }
      persist();
    };

    this.removeAt = function(index){
      employees.splice(index,1);
      persist();
    };

    this.clearAll = function(){
      employees = [];
      persist();
    };
  }]);

  // Controller: Form (Add/Edit)
  app.controller('FormCtrl', ['$scope','$location','EmployeeService', function($scope, $location, EmployeeService){
    $scope.editMode = false;
    $scope.employee = {};

    // If route has a query param ?id=... we could support editing via route, but to keep it simple:
    // If a temp edit object is present in the service (we'll use broadcast from ListCtrl), listen:
    $scope.$on('editEmployee', function(ev, emp){
      $scope.employee = angular.copy(emp);
      $scope.editMode = true;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    $scope.saveEmployee = function(){
      // normalize date format: ensure string (yyyy-mm-dd)
      if($scope.employee.joined instanceof Date){
        var d = $scope.employee.joined;
        $scope.employee.joined = d.toISOString().split('T')[0];
      }
      if($scope.editMode && $scope.employee.id){
        EmployeeService.update($scope.employee);
      } else {
        EmployeeService.add($scope.employee);
      }
      $location.path('/list');
    };

    $scope.reset = function(){
      $scope.employee = {};
      $scope.editMode = false;
      $scope.empForm.$setPristine();
      $scope.empForm.$setUntouched();
    };
  }]);

  // Controller: List
  app.controller('ListCtrl', ['$scope','EmployeeService','$rootScope', function($scope, EmployeeService, $rootScope){
    $scope.employees = EmployeeService.list();
    $scope.q = '';
    $scope.sortKey = '';
    $scope.currentPage = 1;
    $scope.cardsPerPage = 6;

    // custom filter function so search checks multiple fields
    $scope.filterFn = function(emp){
      if(!$scope.q || $scope.q.trim()==='') return true;
      var q = $scope.q.toLowerCase();
      return (emp.name && emp.name.toLowerCase().indexOf(q)!==-1)
          || (emp.position && emp.position.toLowerCase().indexOf(q)!==-1)
          || (emp.department && emp.department.toLowerCase().indexOf(q)!==-1);
    };

    $scope.pageCount = function(){
      var len = ($scope.employees || []).filter($scope.filterFn).length;
      return Math.max(1, Math.ceil(len / $scope.cardsPerPage));
    };

    $scope.remove = function(index){
      // index is relative to the grid slice; to remove correctly find global index
      var visible = ($scope.employees || []).filter($scope.filterFn);
      var empToRemove = visible[$scope.cardsPerPage*($scope.currentPage-1) + index];
      // find index in original array
      var globalIndex = $scope.employees.findIndex(e => e.id === empToRemove.id);
      if(globalIndex !== -1 && confirm('Delete '+ empToRemove.name +'?')){
        EmployeeService.removeAt(globalIndex);
      }
    };

    $scope.edit = function(emp){
      // broadcast the employee object so FormCtrl can pick it up
      $rootScope.$broadcast('editEmployee', emp);
      // navigate to add route (form)
      window.location.hash = '#!/add';
    };

    $scope.clearAll = function(){
      if(confirm('Clear all employees?')){
        EmployeeService.clearAll();
      }
    };

    // Watch query to reset page
    $scope.$watch('q', function(){ $scope.currentPage = 1; });
  }]);

})();
