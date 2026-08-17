from rest_framework import serializers
from .models import RentalItems

class RentalItemsSerializer(serializers.ModelSerializer):

    class Meta:
        model = RentalItems
        
        fields = [
            'id',
            'lender',
            'name',
            'description',
            'price_per_day',
            'availability_status',
            'image',
            'created_at',
        ]

        read_only_fields = [
            'lender',
            'created_at',
        ]

