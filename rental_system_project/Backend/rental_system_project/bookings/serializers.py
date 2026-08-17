from rest_framework import serializers
from .models import Booking

class BookingSerializer(serializers.ModelSerializer):

    class Meta:
        model = Booking
        fields = [
            'id',
            'renter',
            'item',
            'started_date',
            'end_date',
            'status',
            'created_at',
            'updated_at'
        ]

        read_only_fields = [
            'renter',
            'status',
            'created_at',
            'updated_at'
        ]