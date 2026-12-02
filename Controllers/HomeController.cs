using Microsoft.AspNetCore.Mvc;
using PovnaChashaLanding.Models;
using PovnaChashaLanding.Services;

namespace PolnaChashaLanding.Controllers;

public class HomeController : Controller
{

    private readonly TelegramService _telegramService;

    public HomeController(TelegramService telegramService)
    {
        _telegramService = telegramService;
    }
    [HttpGet]
    public IActionResult Index() => View();

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Order(OrderRequest model)
    {
        if (!ModelState.IsValid)
        {
            

            return View("Index", model);
        }

        const decimal pricePerBottle = 170;

        decimal totalPrice = model.Quantity * pricePerBottle;

        var address = $"{model.City}, вул. {model.Street}, буд. {model.House}";

        if (model.PropertyType == "Квартира")
        {
            address +=
                $", кв. {model.Apartment}" +
                $", під'їзд {model.Entrance}" +
                $", поверх {model.Floor}";
        }
        else
        {
            address += ", приватний будинок";
        }

        var message =
            "💧 НОВЕ ЗАМОВЛЕННЯ\n\n" +
            $"👤 Ім’я: {model.Name}\n" +
            $"📞 Телефон: {model.Phone}\n" +
            $"📍 Адреса: {address}\n";
            //$" Кількість: {model.Quantity} бутлів\n" +
            //$"💰 Сума: {totalPrice} грн\n";

        if (!string.IsNullOrWhiteSpace(model.Comment))
        {
            message += $"💬 Коментар: {model.Comment}\n";
        }

        message += $"\n Кількість: {model.Quantity} бутлів\n" +
           $"💰 Сума: {totalPrice} грн\n";
        //message += "\n🚚 Доставка: безкоштовна";

        await _telegramService.SendMessageAsync(message);

        TempData["Success"] =
     "Дякуємо! Ваше замовлення прийнято - очікуйте кур'єра. Також ми можемо зателефонувати для уточнення інформації.";

        return Redirect($"{Url.Action(nameof(Index))}#order");
    }

    public IActionResult About()
    {
        return View();
    }

    public IActionResult Privacy()
    {
        return View();
    }
}
