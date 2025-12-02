from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

from .models import CartItem, Medicine
from .serializers import CartItemSerializer

from django.contrib.auth import get_user_model
User = get_user_model()


class CartListView(APIView):
    def get(self, request):
        user = request.user
        items = CartItem.objects.filter(user=user)
        serializer = CartItemSerializer(items, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)


class AddToCartView(APIView):
    def post(self, request):
        user = request.user
        medicine_id = request.data.get("medicine_id")
        quantity = request.data.get("quantity", 1)

        # Check medicine exists
        medicine = get_object_or_404(Medicine, id=medicine_id)

        # Check if already exists in cart
        item, created = CartItem.objects.get_or_create(
            user=user,
            medicine=medicine,
            defaults={"quantity": quantity}
        )

        if not created:
            item.quantity += quantity
            item.save()

        serializer = CartItemSerializer(item)
        return Response(serializer.data, status=status.HTTP_201_CREATED)


class UpdateCartItemView(APIView):
    def post(self, request):
        item_id = request.data.get("item_id")
        quantity = request.data.get("quantity")

        item = get_object_or_404(CartItem, id=item_id)

        if quantity <= 0:
            item.delete()
            return Response({"deleted": True})

        item.quantity = quantity
        item.save()
        return Response({"updated": True})


class RemoveCartItemView(APIView):
    def post(self, request):
        item_id = request.data.get("item_id")
        item = get_object_or_404(CartItem, id=item_id)
        item.delete()
        return Response({"removed": True})


class MergeLocalCartView(APIView):
    def post(self, request):
        user = request.user
        items = request.data.get("items", [])

        for i in items:
            medicine = Medicine.objects.filter(id=i["medicineId"]).first()
            if not medicine:
                continue

            item, created = CartItem.objects.get_or_create(
                user=user,
                medicine=medicine,
                defaults={"quantity": i["quantity"]}
            )

            if not created:
                item.quantity += i["quantity"]
                item.save()

        return Response({"merged": True})
