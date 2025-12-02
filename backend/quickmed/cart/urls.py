from django.urls import path
from .views import (
    CartListView,
    AddToCartView,
    UpdateCartItemView,
    RemoveCartItemView,
    MergeLocalCartView
)

urlpatterns = [
    path("list/", CartListView.as_view(), name="cart-list"),
    path("add/", AddToCartView.as_view(), name="cart-add"),
    path("update/", UpdateCartItemView.as_view(), name="cart-update"),
    path("remove/", RemoveCartItemView.as_view(), name="cart-remove"),
    path("merge/", MergeLocalCartView.as_view(), name="cart-merge"),
]
