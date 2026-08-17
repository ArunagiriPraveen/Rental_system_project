from django.contrib.auth.models import User
from django.db import models

# Create your models here.

class RentalItems(models.Model):

    AVAILABILITY_STATUS = [
        ('AVAILABLE','Available'),
        ('UNAVAILABLE','Unavailable'),
    ]

    lender = models.ForeignKey(
        User,
        on_delete = models.CASCADE,
        related_name = 'rental_items'
    )

    name = models.CharField(max_length=150)

    description = models.TextField(max_length=1000)

    price_per_day = models.DecimalField(max_digits=15,decimal_places=3)

    availability_status = models.CharField(
        max_length=20,
        choices=AVAILABILITY_STATUS,
        default='AVAILABLE'
    )

    image = models.ImageField(
        upload_to = 'rental_items/',
        blank=True,
        null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )


    def __str__(self):
        return self.name
    