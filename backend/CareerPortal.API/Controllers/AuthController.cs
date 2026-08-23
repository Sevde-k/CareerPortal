using CareerPortal.API.DTOs;
using CareerPortal.API.Models;
using CareerPortal.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace CareerPortal.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterDto registerDto)
    {
        var user = new User
        {
            FullName = registerDto.FullName,
            Email = registerDto.Email,
            PasswordHash = registerDto.Password
        };

        try
        {
            var createdUser = await _authService.RegisterAsync(user);

            return Ok(new
            {
                createdUser.Id,
                createdUser.FullName,
                createdUser.Email,
                createdUser.Role
            });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginDto loginDto)
    {
        var token = await _authService.LoginAsync(
            loginDto.Email,
            loginDto.Password
        );

        if (token == null)
        {
            return Unauthorized("Email or password is incorrect.");
        }

        return Ok(new
        {
            token
        });
    }
}