from django.shortcuts import render
from django.contrib.auth.hashers import make_password, check_password
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

from .models import User
from .serializers import UserSerializer

# Create your views here.

class RegisterView(APIView):

    def post(self, request):

        serializer = UserSerializer(data=request.data)

        if serializer.is_valid():

            User = serializer.save()

            return Response(
                {
                    'message' : 'User registered successfully',
                    'user' : UserSerializer(user).data
                },
                status=status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class LoginView(APIView):
    
    def post(self, request):

        username = request.data.get('username')
        password = request.data.get('password')

        try:
            user = User.objects.get(username=username)

        except User.DoesNotExist:
            return Response(
                {'error': 'Invalid username or password'},
                status = status.HTTP_401_UNAUTHORIZED
            )

        if user.is_suspended:
            return Response(
                {'error' : 'Your account is suspended'},
                status = status.HTTP_403_FORBIDDEN
            )

        if not check_password(password, user.password):
            return Response(
                {'error': 'Invalid username or password'},
                status = status.HTTP_401_UNAUTHORIZED
            )

        return Response(
            {
                'message' : 'Login was Successful',
                'user' : UserSerializer(user).data
            },
            status = status.HTTP_200_OK
        )

class UserListView(APIView):

    def get(self, request):

        user = USer.objects.all()

        serializer = UserSeializer(users, many=True)

        return Response(serializer.data)