from rest_framework.permissions import BasePermission

class IsRenter(BasePermission):
    def has_permission(self, request, view):
        return(
            request.user.is_authenticated
            and request.user.role == 'RENTER'
        )

class IsLender(BasePermission):
    def has_permission(self, request, view):
        return(
            request.user.is_authenticated
            and request.user.role == 'LENDER'
        )