from django.contrib import admin
from .models import Booking

# Register your models here.

@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'renter',
        'item',
        'start_date',
        'end_date',
        'status',
        'created_at'
    )

    list_filter = (
        'status',
        'start_date',
        'end_date'
    )

    search_fields = (
        'renter__username',
        'item__name'
    )