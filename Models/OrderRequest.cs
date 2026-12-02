using System.ComponentModel.DataAnnotations;

namespace PovnaChashaLanding.Models;

public class OrderRequest : IValidatableObject
{
    [Required(ErrorMessage = "Вкажіть ваше ім’я")]
    public string Name { get; set; } = string.Empty;

    [Required(ErrorMessage = "Вкажіть номер телефону")]
    [RegularExpression(
        @"^(?:\+380|380|0)[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$",
        ErrorMessage = "Вкажіть коректний номер телефону")]
    public string Phone { get; set; } = string.Empty;

    [Required(ErrorMessage = "Вкажіть населений пункт")]
    public string City { get; set; } = "Одеса";

    [Required(ErrorMessage = "Вкажіть вулицю")]
    public string Street { get; set; } = string.Empty;

    [Required(ErrorMessage = "Вкажіть номер будинку")]
    public string House { get; set; } = string.Empty;

    [Required(ErrorMessage = "Оберіть тип житла")]
    public string PropertyType { get; set; } = "Квартира";

    public string? Apartment { get; set; }

    public string? Entrance { get; set; }

    public string? Floor { get; set; }

    [Range(2, 100, ErrorMessage = "Мінімальне замовлення — 2 бутлі")]
    public int Quantity { get; set; } = 2;

    public string? Comment { get; set; }


    public IEnumerable<ValidationResult> Validate(
        ValidationContext validationContext)
    {
        if (PropertyType == "Квартира")
        {
            if (string.IsNullOrWhiteSpace(Apartment))
            {
                yield return new ValidationResult(
                    "Вкажіть номер квартири",
                    new[] { nameof(Apartment) });
            }
        }
    }
}