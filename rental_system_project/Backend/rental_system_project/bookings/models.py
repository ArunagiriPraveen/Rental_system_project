from django.db import models

# Create your models here.

class Booking(models.Model):

    STATUS_CHOICES = (
        ('PENDING' , 'Pending'),
        ('CONFIRMED', 'COnfirmed'),
        ('CANCELLED', 'Cancelled'),
        ('COMPLETED', 'Completed'),
    )

    renter = models.ForeignKey(
        'users.User',
        on_delete=models.CASCADE,
        related_name='Bookings'
    )

    item = models.ForeignKey(
        'items.RentalItems',
        on_delete=models.CASCADE,
        related_name='Bookings'
    )

    start_date = models.DateField()

    end_date = models.DateField()

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='PENDING'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    updated_at = models.DateTimeField(
        auto_now=True
    )

    def __str__(self):
        return f"{self.renter} - {self.item}"
    