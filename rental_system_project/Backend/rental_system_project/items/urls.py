from django.urls import path

from.views import(
    RentalItemsListCreateView,
    RentalItemsDetailView,
)

urlpatterns = [
    
    path(
        '',
        RentalItemsListCreateView.as_view(),
        name = 'item-list-create'
    ),

    path(
        '<int:pk>/',
        RentalItemsDetailView.as_view(),
        name = 'item=detail'
    ),

]
