package br.nom.corbal.denison.bisproject.auth.controller.dto.response;

import java.util.List;

public record GetMeResponseDto(
        String name,
        String email,
        List<String> roles) {

}
