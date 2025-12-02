from rest_framework import serializers
from .models import Medicine, CartItem


class MedicineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Medicine
        fields = ["id", "name", "brand", "price", "stock"]


class CartItemSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.get_full_name", read_only=True)
    user_email = serializers.EmailField(source="user.email", read_only=True)
    medicine_name = serializers.CharField(source="medicine.name", read_only=True)
    medicine_brand = serializers.CharField(source="medicine.brand", read_only=True)
    medicine_price = serializers.DecimalField(source="medicine.price", read_only=True, max_digits=10, decimal_places=2)

    class Meta:
        model = CartItem
        fields = [
            "id",
            "user_name",
            "user_email",
            "medicine_name",
            "medicine_brand",
            "medicine_price",
            "quantity",
            "added_at",
        ]
    def get_user_name(self, obj):
        # full name → username → email prefix
        return (
            obj.user.get_full_name()
            or obj.user.username
            or obj.user.email.split("@")[0]
        )




