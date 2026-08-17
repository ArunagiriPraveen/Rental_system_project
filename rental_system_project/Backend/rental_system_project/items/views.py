from django.shortcuts import render

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import RentalItems
from .serializers import RentalItemsSerializer

# Create your views here.

class RentalItemsListCreateView(APIView):

    def get(self, request):

        items = RentalItems.objects.all()

        serializer = RentalItemsSerializer(
            items,
            many = True
        )

        return Response(serializer.data)

    def post(self, request):

        serializer = RentalItemsSerializer(
            data=request.data
        )

        if serializer.is_valid():

            lender_id = request.data.get('lender')

            serializer.save(
                lender_id = lender_id
            )

            return Response(
                serializer.data,
                status = status.HTTP_201_CREATED
            )
        
        return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
        )
    

class RentalItemsDetailView(APIView):

    def grt_object(self, pk):

        try:
            return RentalItems.objects.get(pk=pk)

        except RentalItems.DoesNotExist:
            return None

    def get(self, request, pk):

        item = self.get_object(pk)

        if item is None:
            return Response(
                {'error' : 'Item not found'},
                status = status.HTTP_404_NOT_FOUND
            )

        serializer = RentalItemsSerializer(item)

        return Response(serializer.data)

    def put(self, request, pk):

        item = self.get_object(pk)

        if item is None:
            return Response(
                {'error': 'Item not found'},
                status = status.HTTP_404_NOT_FOUND
            )

        serializer = RentalItemsSerializer(
            item,
            data = request.data,
            partial = True
        )
            
        if serializer.is_valid():

            serializer.save()
            return Response(serializer.data)

        return Response(
            serializer.errors,
            status =  status.HTTP_400_BAD_REQUEST
        )

    def delete(self, request, pk):

        item = self.get_object(pk)

        if item is None:
            return Response(
                {'error': 'Item not found'},
                status = status.HTTP_404_NOT_FOUND
            )

        item.delete()

        return Response(
            {'message': 'Item deleted successfully'},
            status = status.HTTP_204_NO_CONTENT
        )