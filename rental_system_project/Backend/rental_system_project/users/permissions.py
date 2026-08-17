from rest_framework.permissions import BasePermission

class IsLender(BasePermission):
    
    message = "Only lender's are allowed."

class IsRenter(BasePermission):

    message = "Only renter's are allowed."

class IsNotSuspended(BasePermission):

    message = "Your account has been suspended."

    def has_permission(self,request, view):

        user = getattr(request, 'user', None)

        if not user:
            return False

        if hasattr(user, 'is_suspended'):
            return not user.is_suspended

        return False