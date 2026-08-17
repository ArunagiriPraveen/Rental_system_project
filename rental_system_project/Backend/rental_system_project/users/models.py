from django.db import models

# Create your models here.

class User(models.Model):

    ROLE_CHOICES = (
        ('RENTER', 'Renter'),
        ('LENDER', 'Lender'),
    )

    username = models.CharField(max_length=150, unique=True)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=120)

    role = models.CharField(
        max_length=15,
        choices=ROLE_CHOICES
    )

    is_suspended = models.BooleanField(default=False)

    def __str__(self):
        return self.username
    