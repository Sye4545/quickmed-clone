from django.contrib import admin
from .models import Medicine, CartItem

@admin.register(Medicine)
class MedicineAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "brand", "price", "stock")


@admin.register(CartItem)
class CartItemAdmin(admin.ModelAdmin):
    list_display = ("id", "user", "medicine", "quantity", "added_at")
    list_filter = ("user", "medicine")
