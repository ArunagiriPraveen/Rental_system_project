      REBTALHUB - Peer-to-peer Rental Plartform

1.PROJECT OVERVIEW.
    RentalHub is a simplified peer-to-peer rental platform built with a Django REST Framework backend and a plain
HTML, CSS and JavaScript frontend. The platform supports two user roles: Renter and Lender. Renters can
browse available rental items and create bookings, while Lenders can manage their listed items and approve or
reject booking.

2.TECHNOLOGY STACK

*** BACKEND          : Python,Django,Django REST Framework.
*** DATABASE         : MySql.
*** Frontend         : HTML5,CSS3,JavaScript.
*** API Testind      : Postman/Django API.
*** Version Control  : GitHib.

3.PROJCET STRUCTURE
backend/
*** manage.py

*** rental_system_project/
*  *** settings.py
*  *** urls.py
*  *** asgi.py
*  *** wsgi.
*** users/
* *** migrations/
* *** models.py
* *** serializers.py
* *** views.py
* *** urls.py
* *** permissions.py
* *** admin.py
*** items/
* *** migrations/
* *** models.py
* *** serializers.py
* *** views.py
* *** urls.py
* *** permissions.py
* *** admin.py
*** bookings/
  * *** migrations/
* *** models.py
* *** serializers.py
* *** views.py
* *** urls.py
* *** permissions.py
* *** admin.py

*** media/
*** items/

frontend/
*** index.html  
*** login.html
*** register.html
*** items.html
*** booking.html
*** owner-bookings.html

*** css/
* *** style.css
* 
*** js/
* *** api.js
* *** auth.js
* *** items.js
* *** booking.js
* *** owner.js

3.The communication works like this:
      HTML
      CSS
      JavaScript
           |
           | Fetch API
           v
      Django REST Framework
           |
           | Django ORM
           v
      MySQL Database

4.API TESTINGS

--------------- /api/users/register/
--------------- /api/token/
--------------- /api/items/
--------------- /api/items/<id>/
--------------- /api/bookings/
--------------- /api/bookings/<id>/
--------------- /api/bookings/<id>/approve/
--------------- /api/bookings/<id>/reject/
      
