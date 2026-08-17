from rest_framework.permissions import BasePermission

class IsLender(BasePermission):

    def has_permission(self, request, view):

        if requested.method == 'GET':
            return True

        if not request.user:
            return False

        return request.user.role == 'LENDER'