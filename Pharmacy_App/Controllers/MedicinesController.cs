using Microsoft.AspNetCore.Mvc;
using Pharmacy_App.Models;
using Pharmacy_App.Services;

namespace Pharmacy_App.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicinesController : ControllerBase
    {
        private readonly MedicineService _service;

        public MedicinesController(MedicineService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult Get()
        {
            return Ok(_service.GetAll());
        }

        [HttpPost]
        public IActionResult Post(Medicine medicine)
        {
            _service.Add(medicine);

            return Ok();
        }
    }
}
