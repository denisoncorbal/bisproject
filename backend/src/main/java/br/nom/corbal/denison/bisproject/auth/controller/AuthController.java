package br.nom.corbal.denison.bisproject.auth.controller;

import java.net.URI;
import java.util.Collections;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.nom.corbal.denison.bisproject.auth.controller.dto.response.GetMeResponseDto;

@RequestMapping("/api/v1/auth")
@RestController
public class AuthController {
    @GetMapping("/login")
    public ResponseEntity<Object> login() {
        return ResponseEntity.status(HttpStatus.FOUND).location(URI.create("https://bisproject.denison.corbal.nom.br"))
                .build();
    }

    @GetMapping("/me")
    public ResponseEntity<GetMeResponseDto> me(
            @AuthenticationPrincipal Jwt jwt) {

        if (jwt == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        Map<String, Object> realmAccess = jwt.getClaim("realm_access");

        List<String> roles = Collections.emptyList();

        if (realmAccess != null) {
            Object rolesObject = realmAccess.get("roles");

            if (rolesObject instanceof List<?> list) {
                roles = list.stream()
                        .filter(String.class::isInstance)
                        .map(String.class::cast)
                        .toList();
            }
        }

        GetMeResponseDto response = new GetMeResponseDto(
                jwt.getClaimAsString("name"),
                jwt.getClaimAsString("email"),
                roles);

        return ResponseEntity.ok(response);
    }

}
