using System.Text;
using System.Text.Json;

namespace PovnaChashaLanding.Services;

public class TelegramService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    private readonly ILogger<TelegramService> _logger;

    public TelegramService(
        HttpClient httpClient,
        IConfiguration configuration,
        ILogger<TelegramService> logger)
    {
        _httpClient = httpClient;
        _configuration = configuration;
        _logger = logger;
    }

    public async Task<bool> SendMessageAsync(string message)
    {
        var botToken = _configuration["Telegram:BotToken"];

        var chatIds = _configuration
            .GetSection("Telegram:ChatIds")
            .Get<string[]>();

        if (string.IsNullOrWhiteSpace(botToken))
        {
            _logger.LogError("Telegram BotToken не указан.");
            return false;
        }

        if (chatIds == null || chatIds.Length == 0)
        {
            _logger.LogError("Telegram ChatIds не указаны.");
            return false;
        }

        var url = $"https://api.telegram.org/bot{botToken}/sendMessage";

        bool allMessagesSent = true;

        foreach (var chatId in chatIds)
        {
            if (string.IsNullOrWhiteSpace(chatId))
                continue;

            var data = new
            {
                chat_id = chatId,
                text = message
            };

            var json = JsonSerializer.Serialize(data);

            using var content = new StringContent(
                json,
                Encoding.UTF8,
                "application/json");

            try
            {
                var response = await _httpClient.PostAsync(url, content);

                var responseText = await response.Content.ReadAsStringAsync();

                if (!response.IsSuccessStatusCode)
                {
                    _logger.LogError(
                        "Telegram API повернув помилку для ChatId {ChatId}. Status: {StatusCode}. Response: {Response}",
                        chatId,
                        response.StatusCode,
                        responseText);

                    allMessagesSent = false;
                }
                else
                {
                    _logger.LogInformation(
                        "Повідомлення успішно відправлено в Telegram для ChatId {ChatId}.",
                        chatId);
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(
                    ex,
                    "Помилка під час відправки повідомлення в Telegram для ChatId {ChatId}.",
                    chatId);

                allMessagesSent = false;
            }
        }

        return allMessagesSent;
    }
}